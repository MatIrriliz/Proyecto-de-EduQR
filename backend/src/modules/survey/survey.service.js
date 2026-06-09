/**
 * Servicio de encuestas anónimas.
 * Las respuestas NO almacenan student_id.
 */
const AppError = require('../../shared/errors/AppError');
const classesRepository = require('../classes/classes.repository');
const academicRepository = require('../academic/academic.repository');
const surveyRepository = require('./survey.repository');

async function getByClassId(classId, user) {
  const cls = await classesRepository.findById(classId);
  if (!cls) throw new AppError('Clase no encontrada', 404);

  if (user.role === 'student') {
    const enrolled = await academicRepository.isStudentEnrolled(cls.section_id, user.id);
    if (!enrolled) throw new AppError('No está inscrito en esta sección', 403);
  }

  const survey = await surveyRepository.findByClassId(classId);
  if (!survey) throw new AppError('Encuesta no encontrada', 404);
  if (!survey.is_active) throw new AppError('La encuesta no está activa', 422);

  const questions = await surveyRepository.getQuestions(survey.id);

  return {
    id: survey.id,
    classId,
    classTitle: cls.title,
    isAnonymous: true,
    questions: questions.map((q) => ({
      id: q.id,
      text: q.text,
      type: q.question_type,
      orderIndex: q.order_index,
    })),
  };
}

async function submitResponses(surveyId, responses, user) {
  const survey = await surveyRepository.findById(surveyId);
  if (!survey) throw new AppError('Encuesta no encontrada', 404);
  if (!survey.is_active) throw new AppError('La encuesta no está activa', 422);

  const cls = await classesRepository.findById(survey.class_id);
  if (user.role === 'student') {
    const enrolled = await academicRepository.isStudentEnrolled(cls.section_id, user.id);
    if (!enrolled) throw new AppError('No está inscrito en esta sección', 403);
  }

  if (!responses || responses.length === 0) {
    throw new AppError('Debe responder al menos una pregunta', 400);
  }

  // Respuestas anónimas — sin student_id
  await surveyRepository.saveResponses(surveyId, responses);

  return { message: 'Respuestas registradas de forma anónima' };
}

async function getResults(surveyId, user) {
  const survey = await surveyRepository.findById(surveyId);
  if (!survey) throw new AppError('Encuesta no encontrada', 404);

  const cls = await classesRepository.findById(survey.class_id);
  if (user.role === 'teacher' && cls.teacher_id !== user.id) {
    throw new AppError('No tiene acceso', 403);
  }

  const results = await surveyRepository.getResults(surveyId);
  return {
    surveyId,
    classTitle: cls.title,
    isAnonymous: true,
    results,
  };
}

module.exports = { getByClassId, submitResponses, getResults };
