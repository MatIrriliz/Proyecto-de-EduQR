/**
 * Repositorio de estructura académica.
 * Carreras, asignaturas, secciones e inscripciones.
 */
const { query } = require('../../config/database');

// --- Carreras ---
async function findAllCareers() {
  const result = await query('SELECT * FROM careers ORDER BY name');
  return result.rows;
}

async function findCareerById(id) {
  const result = await query('SELECT * FROM careers WHERE id = $1', [id]);
  return result.rows[0] || null;
}

async function createCareer({ name, code }) {
  const result = await query(
    'INSERT INTO careers (name, code) VALUES ($1, $2) RETURNING *',
    [name, code]
  );
  return result.rows[0];
}

async function updateCareer(id, { name, code, isActive }) {
  const result = await query(
    'UPDATE careers SET name = COALESCE($2, name), code = COALESCE($3, code), is_active = COALESCE($4, is_active) WHERE id = $1 RETURNING *',
    [id, name, code, isActive]
  );
  return result.rows[0] || null;
}

async function deleteCareer(id) {
  const result = await query('DELETE FROM careers WHERE id = $1 RETURNING id', [id]);
  return result.rows[0] || null;
}

// --- Asignaturas ---
async function findAllSubjects(careerId) {
  let sql = 'SELECT s.*, c.name as career_name FROM subjects s JOIN careers c ON c.id = s.career_id';
  const params = [];
  if (careerId) {
    sql += ' WHERE s.career_id = $1';
    params.push(careerId);
  }
  sql += ' ORDER BY s.name';
  const result = await query(sql, params);
  return result.rows;
}

async function createSubject({ careerId, name, code }) {
  const result = await query(
    'INSERT INTO subjects (career_id, name, code) VALUES ($1, $2, $3) RETURNING *',
    [careerId, name, code]
  );
  return result.rows[0];
}

async function updateSubject(id, data) {
  const result = await query(
    'UPDATE subjects SET name = COALESCE($2, name), code = COALESCE($3, code) WHERE id = $1 RETURNING *',
    [id, data.name, data.code]
  );
  return result.rows[0] || null;
}

async function deleteSubject(id) {
  const result = await query('DELETE FROM subjects WHERE id = $1 RETURNING id', [id]);
  return result.rows[0] || null;
}

// --- Secciones ---
async function findAllSections(subjectId, userId, role) {
  let sql = `
    SELECT sec.*, sub.name as subject_name, sub.code as subject_code
    FROM sections sec
    JOIN subjects sub ON sub.id = sec.subject_id`;
  const params = [];
  let idx = 1;

  if (role === 'teacher') {
    sql += ` JOIN section_teachers st ON st.section_id = sec.id WHERE st.teacher_id = $${idx++}`;
    params.push(userId);
    if (subjectId) {
      sql += ` AND sec.subject_id = $${idx++}`;
      params.push(subjectId);
    }
  } else if (role === 'student') {
    sql += ` JOIN section_students ss ON ss.section_id = sec.id WHERE ss.student_id = $${idx++}`;
    params.push(userId);
    if (subjectId) {
      sql += ` AND sec.subject_id = $${idx++}`;
      params.push(subjectId);
    }
  } else {
    sql += ' WHERE 1=1';
    if (subjectId) {
      sql += ` AND sec.subject_id = $${idx++}`;
      params.push(subjectId);
    }
  }
  sql += ' ORDER BY sec.name';
  const result = await query(sql, params);
  return result.rows;
}

async function findSectionById(id) {
  const result = await query(
    `SELECT sec.*, sub.name as subject_name FROM sections sec
     JOIN subjects sub ON sub.id = sec.subject_id WHERE sec.id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function createSection({ subjectId, name, semester }) {
  const result = await query(
    'INSERT INTO sections (subject_id, name, semester) VALUES ($1, $2, $3) RETURNING *',
    [subjectId, name, semester]
  );
  return result.rows[0];
}

async function updateSection(id, data) {
  const result = await query(
    'UPDATE sections SET name = COALESCE($2, name), semester = COALESCE($3, semester) WHERE id = $1 RETURNING *',
    [id, data.name, data.semester]
  );
  return result.rows[0] || null;
}

async function deleteSection(id) {
  const result = await query('DELETE FROM sections WHERE id = $1 RETURNING id', [id]);
  return result.rows[0] || null;
}

// --- Inscripciones ---
async function enrollStudents(sectionId, studentIds) {
  for (const studentId of studentIds) {
    await query(
      'INSERT INTO section_students (section_id, student_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [sectionId, studentId]
    );
  }
}

async function unenrollStudent(sectionId, studentId) {
  await query('DELETE FROM section_students WHERE section_id = $1 AND student_id = $2', [sectionId, studentId]);
}

async function assignTeachers(sectionId, teacherIds) {
  for (const teacherId of teacherIds) {
    await query(
      'INSERT INTO section_teachers (section_id, teacher_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [sectionId, teacherId]
    );
  }
}

async function getSectionStudents(sectionId) {
  const result = await query(
    `SELECT u.id, u.email, u.first_name, u.last_name, ss.enrolled_at
     FROM section_students ss JOIN users u ON u.id = ss.student_id
     WHERE ss.section_id = $1 ORDER BY u.last_name`,
    [sectionId]
  );
  return result.rows;
}

async function getSectionTeachers(sectionId) {
  const result = await query(
    `SELECT u.id, u.email, u.first_name, u.last_name
     FROM section_teachers st JOIN users u ON u.id = st.teacher_id
     WHERE st.section_id = $1`,
    [sectionId]
  );
  return result.rows;
}

async function isStudentEnrolled(sectionId, studentId) {
  const result = await query(
    'SELECT 1 FROM section_students WHERE section_id = $1 AND student_id = $2',
    [sectionId, studentId]
  );
  return result.rows.length > 0;
}

async function isTeacherAssigned(sectionId, teacherId) {
  const result = await query(
    'SELECT 1 FROM section_teachers WHERE section_id = $1 AND teacher_id = $2',
    [sectionId, teacherId]
  );
  return result.rows.length > 0;
}

module.exports = {
  findAllCareers, findCareerById, createCareer, updateCareer, deleteCareer,
  findAllSubjects, createSubject, updateSubject, deleteSubject,
  findAllSections, findSectionById, createSection, updateSection, deleteSection,
  enrollStudents, unenrollStudent, assignTeachers,
  getSectionStudents, getSectionTeachers, isStudentEnrolled, isTeacherAssigned,
};
