/**
 * Repositorio de encuestas anónimas.
 */
const { query } = require('../../config/database');

async function findByClassId(classId) {
  const result = await query('SELECT * FROM surveys WHERE class_id = $1', [classId]);
  return result.rows[0] || null;
}

async function findById(id) {
  const result = await query('SELECT * FROM surveys WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function getQuestions(surveyId) {
  const result = await query(
    'SELECT * FROM survey_questions WHERE survey_id = $1 ORDER BY order_index',
    [surveyId]
  );
  return result.rows;
}

async function saveResponses(surveyId, responses) {
  for (const r of responses) {
    await query(
      'INSERT INTO survey_responses (survey_id, question_id, answer) VALUES ($1, $2, $3)',
      [surveyId, r.questionId, r.answer]
    );
  }
}

async function getResults(surveyId) {
  const questions = await getQuestions(surveyId);
  const results = [];

  for (const q of questions) {
    const respResult = await query(
      `SELECT answer, COUNT(*) as count
       FROM survey_responses
       WHERE survey_id = $1 AND question_id = $2
       GROUP BY answer`,
      [surveyId, q.id]
    );

    const totalResult = await query(
      'SELECT COUNT(DISTINCT responded_at) as total FROM survey_responses WHERE survey_id = $1 AND question_id = $2',
      [surveyId, q.id]
    );

    results.push({
      questionId: q.id,
      text: q.text,
      type: q.question_type,
      totalResponses: parseInt(totalResult.rows[0]?.total || '0', 10),
      breakdown: respResult.rows.map((r) => ({
        answer: r.answer,
        count: parseInt(r.count, 10),
      })),
    });
  }

  return results;
}

module.exports = { findByClassId, findById, getQuestions, saveResponses, getResults };
