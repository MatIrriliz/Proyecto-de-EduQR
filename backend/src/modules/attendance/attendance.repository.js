/**
 * Repositorio de asistencia.
 */
const { query } = require('../../config/database');

async function findByQrToken(qrToken) {
  const result = await query(
    `SELECT ac.*, c.id as class_id, c.status, c.section_id, c.title
     FROM attendance_codes ac
     JOIN classes c ON c.id = ac.class_id
     WHERE ac.qr_token = $1`,
    [qrToken]
  );
  return result.rows[0] || null;
}

async function findByManualCode(manualCode) {
  const result = await query(
    `SELECT ac.*, c.id as class_id, c.status, c.section_id, c.title
     FROM attendance_codes ac
     JOIN classes c ON c.id = ac.class_id
     WHERE ac.manual_code = $1`,
    [manualCode.toUpperCase()]
  );
  return result.rows[0] || null;
}

async function exists(classId, studentId) {
  const result = await query(
    'SELECT 1 FROM attendance WHERE class_id = $1 AND student_id = $2',
    [classId, studentId]
  );
  return result.rows.length > 0;
}

async function register(classId, studentId) {
  const result = await query(
    `INSERT INTO attendance (class_id, student_id) VALUES ($1, $2)
     RETURNING id, registered_at`,
    [classId, studentId]
  );
  return result.rows[0];
}

async function getHistory(studentId) {
  const result = await query(
    `SELECT a.id, a.registered_at, c.title as class_title, c.scheduled_at,
            sec.name as section_name, sub.name as subject_name
     FROM attendance a
     JOIN classes c ON c.id = a.class_id
     JOIN sections sec ON sec.id = c.section_id
     JOIN subjects sub ON sub.id = sec.subject_id
     WHERE a.student_id = $1
     ORDER BY a.registered_at DESC`,
    [studentId]
  );
  return result.rows;
}

module.exports = { findByQrToken, findByManualCode, exists, register, getHistory };
