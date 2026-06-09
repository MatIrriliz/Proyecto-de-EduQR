/**
 * Servicio de quiz.
 * Creación, envío de respuestas y cálculo de puntaje.
 */
const AppError = require('../../shared/errors/AppError');
const classesRepository = require('../classes/classes.repository');
const academicRepository = require('../academic/academic.repository');
const quizRepository = require('./quiz.repository');

async function create(data, teacherId) {
  if (!data.questions || data.questions.length < 1 || data.questions.length > 10) {
    throw new AppError('El quiz debe tener entre 1 y 10 preguntas', 400);
  }

  for (const q of data.questions) {
    const correctCount = q.options.filter((o) => o.isCorrect).length;
    if (correctCount !== 1) {
      throw new AppError(`Cada pregunta debe tener exactamente una respuesta correcta: "${q.text}"`, 400);
    }
  }

  const cls = await classesRepository.findById(data.classId);
  if (!cls) throw new AppError('Clase no encontrada', 404);
  if (cls.teacher_id !== teacherId) throw new AppError('No es el docente de esta clase', 403);

  const existing = await quizRepository.findByClassId(data.classId);
  if (existing) throw new AppError('Ya existe un quiz para esta clase', 409);

  const quiz = await quizRepository.create({
    classId: data.classId,
    maxAttempts: data.maxAttempts || 1,
    questions: data.questions,
  });

  return getById(quiz.id, { id: teacherId, role: 'teacher' });
}

async function getById(id, user) {
  const quiz = await quizRepository.findById(id);
  if (!quiz) throw new AppError('Quiz no encontrado', 404);

  const cls = await classesRepository.findById(quiz.class_id);
  if (user.role === 'teacher' && cls.teacher_id !== user.id) {
    throw new AppError('No tiene acceso a este quiz', 403);
  }
  if (user.role === 'student') {
    const enrolled = await academicRepository.isStudentEnrolled(cls.section_id, user.id);
    if (!enrolled) throw new AppError('No está inscrito en esta sección', 403);
  }

  const hideCorrect = user.role === 'student';
  const questions = await quizRepository.getQuestions(id, hideCorrect);

  return {
    id: quiz.id,
    classId: quiz.class_id,
    classTitle: cls.title,
    status: quiz.status,
    maxAttempts: quiz.max_attempts,
    questions,
  };
}

async function updateStatus(id, status, teacherId) {
  const quiz = await quizRepository.findById(id);
  if (!quiz) throw new AppError('Quiz no encontrado', 404);

  const cls = await classesRepository.findById(quiz.class_id);
  if (cls.teacher_id !== teacherId) throw new AppError('No es el docente de esta clase', 403);

  const updated = await quizRepository.updateStatus(id, status);
  return { id: updated.id, status: updated.status };
}

async function submitAttempt(quizId, answers, studentId) {
  const quiz = await quizRepository.findById(quizId);
  if (!quiz) throw new AppError('Quiz no encontrado', 404);
  if (quiz.status !== 'open') throw new AppError('El quiz no está abierto', 422);

  const cls = await classesRepository.findById(quiz.class_id);
  const enrolled = await academicRepository.isStudentEnrolled(cls.section_id, studentId);
  if (!enrolled) throw new AppError('No está inscrito en esta sección', 403);

  const attempts = await quizRepository.countAttempts(quizId, studentId);
  if (attempts >= quiz.max_attempts) {
    throw new AppError('Ha agotado los intentos permitidos', 422);
  }

  const correctOptions = await quizRepository.getCorrectOptions(quizId);
  const correctMap = new Map(correctOptions.map((o) => [o.question_id, o.id]));

  let correctCount = 0;
  const gradedAnswers = answers.map((a) => {
    const expectedOptionId = correctMap.get(a.questionId);
    const isCorrect = a.optionId === expectedOptionId;
    if (isCorrect) correctCount++;
    return { ...a, isCorrect };
  });

  const totalQuestions = correctOptions.length;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 10000) / 100 : 0;

  const attempt = await quizRepository.createAttempt({
    quizId,
    studentId,
    attemptNumber: attempts + 1,
    score,
    answers: gradedAnswers,
  });

  return {
    attemptId: attempt.id,
    score: parseFloat(attempt.score),
    attemptNumber: attempt.attempt_number,
    correctAnswers: correctCount,
    totalQuestions,
  };
}

async function getResults(quizId, user) {
  const quiz = await quizRepository.findById(quizId);
  if (!quiz) throw new AppError('Quiz no encontrado', 404);

  const cls = await classesRepository.findById(quiz.class_id);
  if (user.role === 'teacher' && cls.teacher_id !== user.id) {
    throw new AppError('No tiene acceso', 403);
  }

  const rows = await quizRepository.getResults(quizId);
  return rows.map((r) => ({
    id: r.id,
    firstName: r.first_name,
    lastName: r.last_name,
    email: r.email,
    score: parseFloat(r.score),
    attemptNumber: r.attempt_number,
    submittedAt: r.submitted_at,
  }));
}

async function getHistory(studentId) {
  const rows = await quizRepository.getStudentHistory(studentId);
  return rows.map((r) => ({
    id: r.id,
    classTitle: r.class_title,
    subjectName: r.subject_name,
    score: parseFloat(r.score),
    attemptNumber: r.attempt_number,
    submittedAt: r.submitted_at,
    quizStatus: r.status,
  }));
}

module.exports = { create, getById, updateStatus, submitAttempt, getResults, getHistory };
