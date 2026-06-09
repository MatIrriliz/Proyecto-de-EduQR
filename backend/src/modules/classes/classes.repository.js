/**
 * Repositorio de clases/sesiones.
 */
const { query } = require('../../config/database');

async function findAll(teacherId, sectionId) {
  let sql = `
    SELECT c.*, sec.name as section_name, sub.name as subject_name
    FROM classes c
    JOIN sections sec ON sec.id = c.section_id
    JOIN subjects sub ON sub.id = sec.subject_id
    WHERE c.teacher_id = $1`;
  const params = [teacherId];
  if (sectionId) {
    sql += ' AND c.section_id = $2';
    params.push(sectionId);
  }
  sql += ' ORDER BY c.scheduled_at DESC';
  const result = await query(sql, params);
  return result.rows;
}

async function findById(id) {
  const result = await query(
    `SELECT c.*, sec.name as section_name, sub.name as subject_name
     FROM classes c
     JOIN sections sec ON sec.id = c.section_id
     JOIN subjects sub ON sub.id = sec.subject_id
     WHERE c.id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function create({ sectionId, teacherId, title, expiresAt }) {
  const client = await require('../../config/database').pool.connect();
  try {
    await client.query('BEGIN');
    const classResult = await client.query(
      `INSERT INTO classes (section_id, teacher_id, title) VALUES ($1, $2, $3) RETURNING *`,
      [sectionId, teacherId, title]
    );
    const classRow = classResult.rows[0];

    const { generateManualCode } = require('../../shared/utils/generateCode');
    let manualCode = generateManualCode();
    let attempts = 0;
    while (attempts < 5) {
      try {
        await client.query(
          `INSERT INTO attendance_codes (class_id, manual_code, expires_at) VALUES ($1, $2, $3)`,
          [classRow.id, manualCode, expiresAt]
        );
        break;
      } catch (e) {
        if (e.code === '23505') { manualCode = generateManualCode(); attempts++; }
        else throw e;
      }
    }

    // Crear encuesta con preguntas predefinidas
    const surveyResult = await client.query(
      'INSERT INTO surveys (class_id) VALUES ($1) RETURNING id',
      [classRow.id]
    );
    const surveyId = surveyResult.rows[0].id;
    const defaultQuestions = [
      { text: '¿Logró comprender la clase realizada el día de hoy?', type: 'comprehension' },
      { text: '¿El profesor cumple con la rúbrica publicada por la universidad?', type: 'rubric_compliance' },
    ];
    for (let i = 0; i < defaultQuestions.length; i++) {
      await client.query(
        'INSERT INTO survey_questions (survey_id, text, question_type, order_index) VALUES ($1, $2, $3, $4)',
        [surveyId, defaultQuestions[i].text, defaultQuestions[i].type, i]
      );
    }

    await client.query('COMMIT');
    return classRow;
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}

async function closeClass(id) {
  const result = await query(
    `UPDATE classes SET status = 'closed', closed_at = NOW() WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows[0] || null;
}

async function getAttendanceCode(classId) {
  const result = await query(
    'SELECT * FROM attendance_codes WHERE class_id = $1',
    [classId]
  );
  return result.rows[0] || null;
}

async function getAttendanceList(classId) {
  const result = await query(
    `SELECT a.id, a.registered_at, u.id as student_id, u.first_name, u.last_name, u.email
     FROM attendance a JOIN users u ON u.id = a.student_id
     WHERE a.class_id = $1 ORDER BY a.registered_at`,
    [classId]
  );
  return result.rows;
}

async function countAttendance(classId) {
  const result = await query('SELECT COUNT(*) FROM attendance WHERE class_id = $1', [classId]);
  return parseInt(result.rows[0].count, 10);
}

module.exports = {
  findAll, findById, create, closeClass, getAttendanceCode, getAttendanceList, countAttendance,
};
