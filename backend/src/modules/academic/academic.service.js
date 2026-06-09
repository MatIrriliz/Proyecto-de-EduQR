/**
 * Servicio de estructura académica.
 * Lógica de negocio para carreras, asignaturas y secciones.
 */
const AppError = require('../../shared/errors/AppError');
const academicRepository = require('./academic.repository');

function mapCareer(row) {
  return { id: row.id, name: row.name, code: row.code, isActive: row.is_active };
}

function mapSubject(row) {
  return {
    id: row.id,
    careerId: row.career_id,
    careerName: row.career_name,
    name: row.name,
    code: row.code,
  };
}

function mapSection(row) {
  return {
    id: row.id,
    subjectId: row.subject_id,
    subjectName: row.subject_name,
    subjectCode: row.subject_code,
    name: row.name,
    semester: row.semester,
  };
}

// Carreras
async function listCareers() {
  const rows = await academicRepository.findAllCareers();
  return rows.map(mapCareer);
}

async function createCareer(data) {
  const row = await academicRepository.createCareer(data);
  return mapCareer(row);
}

async function updateCareer(id, data) {
  const row = await academicRepository.updateCareer(id, data);
  if (!row) throw new AppError('Carrera no encontrada', 404);
  return mapCareer(row);
}

async function deleteCareer(id) {
  try {
    const row = await academicRepository.deleteCareer(id);
    if (!row) throw new AppError('Carrera no encontrada', 404);
  } catch (err) {
    if (err.code === '23503') throw new AppError('No se puede eliminar: tiene asignaturas asociadas', 409);
    throw err;
  }
}

// Asignaturas
async function listSubjects(careerId) {
  const rows = await academicRepository.findAllSubjects(careerId);
  return rows.map(mapSubject);
}

async function createSubject(data) {
  const row = await academicRepository.createSubject(data);
  return mapSubject(row);
}

async function updateSubject(id, data) {
  const row = await academicRepository.updateSubject(id, data);
  if (!row) throw new AppError('Asignatura no encontrada', 404);
  return mapSubject(row);
}

async function deleteSubject(id) {
  try {
    const row = await academicRepository.deleteSubject(id);
    if (!row) throw new AppError('Asignatura no encontrada', 404);
  } catch (err) {
    if (err.code === '23503') throw new AppError('No se puede eliminar: tiene secciones asociadas', 409);
    throw err;
  }
}

// Secciones
async function listSections(subjectId, user) {
  const rows = await academicRepository.findAllSections(subjectId, user.id, user.role);
  return rows.map(mapSection);
}

async function createSection(data) {
  const row = await academicRepository.createSection(data);
  return mapSection(row);
}

async function updateSection(id, data) {
  const row = await academicRepository.updateSection(id, data);
  if (!row) throw new AppError('Sección no encontrada', 404);
  return mapSection(row);
}

async function deleteSection(id) {
  const row = await academicRepository.deleteSection(id);
  if (!row) throw new AppError('Sección no encontrada', 404);
}

async function enrollStudents(sectionId, studentIds) {
  const section = await academicRepository.findSectionById(sectionId);
  if (!section) throw new AppError('Sección no encontrada', 404);
  await academicRepository.enrollStudents(sectionId, studentIds);
  return getSectionStudents(sectionId);
}

async function unenrollStudent(sectionId, studentId) {
  await academicRepository.unenrollStudent(sectionId, studentId);
}

async function assignTeachers(sectionId, teacherIds) {
  const section = await academicRepository.findSectionById(sectionId);
  if (!section) throw new AppError('Sección no encontrada', 404);
  await academicRepository.assignTeachers(sectionId, teacherIds);
  return getSectionTeachers(sectionId);
}

async function getSectionStudents(sectionId) {
  const rows = await academicRepository.getSectionStudents(sectionId);
  return rows.map((r) => ({
    id: r.id,
    email: r.email,
    firstName: r.first_name,
    lastName: r.last_name,
    enrolledAt: r.enrolled_at,
  }));
}

async function getSectionTeachers(sectionId) {
  const rows = await academicRepository.getSectionTeachers(sectionId);
  return rows.map((r) => ({
    id: r.id,
    email: r.email,
    firstName: r.first_name,
    lastName: r.last_name,
  }));
}

module.exports = {
  listCareers, createCareer, updateCareer, deleteCareer,
  listSubjects, createSubject, updateSubject, deleteSubject,
  listSections, createSection, updateSection, deleteSection,
  enrollStudents, unenrollStudent, assignTeachers,
  getSectionStudents, getSectionTeachers,
};
