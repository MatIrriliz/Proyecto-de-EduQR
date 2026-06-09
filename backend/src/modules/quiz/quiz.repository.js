/**
 * Repositorio de quiz.
 */
const { query, pool } = require('../../config/database');

async function findByClassId(classId) {
  const result = await query('SELECT * FROM quizzes WHERE class_id = $1', [classId]);
  return result.rows[0] || null;
}

async function findById(id) {
  const result = await query('SELECT * FROM quizzes WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function create({ classId, maxAttempts, questions }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const quizResult = await client.query(
      'INSERT INTO quizzes (class_id, max_attempts) VALUES ($1, $2) RETURNING *',
      [classId, maxAttempts]
    );
    const quiz = quizResult.rows[0];

    for (let qi = 0; qi < questions.length; qi++) {
      const q = questions[qi];
      const qResult = await client.query(
        'INSERT INTO quiz_questions (quiz_id, text, order_index) VALUES ($1, $2, $3) RETURNING id',
        [quiz.id, q.text, qi]
      );
      const questionId = qResult.rows[0].id;
      for (const opt of q.options) {
        await client.query(
          'INSERT INTO quiz_options (question_id, text, is_correct) VALUES ($1, $2, $3)',
          [questionId, opt.text, opt.isCorrect || false]
        );
      }
    }
    await client.query('COMMIT');
    return quiz;
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}

async function getQuestions(quizId, hideCorrect = true) {
  const qResult = await query(
    'SELECT * FROM quiz_questions WHERE quiz_id = $1 ORDER BY order_index',
    [quizId]
  );
  const questions = [];
  for (const q of qResult.rows) {
    const optResult = await query(
      `SELECT id, text${hideCorrect ? '' : ', is_correct'} FROM quiz_options WHERE question_id = $1`,
      [q.id]
    );
    questions.push({
      id: q.id,
      text: q.text,
      orderIndex: q.order_index,
      options: optResult.rows.map((o) => ({
        id: o.id,
        text: o.text,
        ...(hideCorrect ? {} : { isCorrect: o.is_correct }),
      })),
    });
  }
  return questions;
}

async function updateStatus(id, status) {
  const result = await query(
    'UPDATE quizzes SET status = $2 WHERE id = $1 RETURNING *',
    [id, status]
  );
  return result.rows[0] || null;
}

async function countAttempts(quizId, studentId) {
  const result = await query(
    'SELECT COUNT(*) FROM quiz_attempts WHERE quiz_id = $1 AND student_id = $2',
    [quizId, studentId]
  );
  return parseInt(result.rows[0].count, 10);
}

async function createAttempt({ quizId, studentId, attemptNumber, score, answers }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const attemptResult = await client.query(
      'INSERT INTO quiz_attempts (quiz_id, student_id, score, attempt_number) VALUES ($1, $2, $3, $4) RETURNING *',
      [quizId, studentId, score, attemptNumber]
    );
    const attempt = attemptResult.rows[0];
    for (const ans of answers) {
      await client.query(
        'INSERT INTO quiz_answers (attempt_id, question_id, option_id, is_correct) VALUES ($1, $2, $3, $4)',
        [attempt.id, ans.questionId, ans.optionId, ans.isCorrect]
      );
    }
    await client.query('COMMIT');
    return attempt;
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}

async function getResults(quizId) {
  const result = await query(
    `SELECT qa.id, qa.score, qa.attempt_number, qa.submitted_at,
            u.first_name, u.last_name, u.email
     FROM quiz_attempts qa
     JOIN users u ON u.id = qa.student_id
     WHERE qa.quiz_id = $1
     ORDER BY qa.submitted_at DESC`,
    [quizId]
  );
  return result.rows;
}

async function getStudentHistory(studentId) {
  const result = await query(
    `SELECT qa.id, qa.score, qa.attempt_number, qa.submitted_at,
            q.status, c.title as class_title, sub.name as subject_name
     FROM quiz_attempts qa
     JOIN quizzes q ON q.id = qa.quiz_id
     JOIN classes c ON c.id = q.class_id
     JOIN sections sec ON sec.id = c.section_id
     JOIN subjects sub ON sub.id = sec.subject_id
     WHERE qa.student_id = $1
     ORDER BY qa.submitted_at DESC`,
    [studentId]
  );
  return result.rows;
}

async function getCorrectOptions(quizId) {
  const result = await query(
    `SELECT qo.id, qo.question_id, qo.is_correct
     FROM quiz_options qo
     JOIN quiz_questions qq ON qq.id = qo.question_id
     WHERE qq.quiz_id = $1 AND qo.is_correct = true`,
    [quizId]
  );
  return result.rows;
}

module.exports = {
  findByClassId, findById, create, getQuestions, updateStatus,
  countAttempts, createAttempt, getResults, getStudentHistory, getCorrectOptions,
};
