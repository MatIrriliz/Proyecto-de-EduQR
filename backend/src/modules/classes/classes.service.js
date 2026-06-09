/**
 * Servicio de gestión de clases.
 * Creación, cierre, códigos QR y listado de asistencia.
 */
const AppError = require('../../shared/errors/AppError');
const academicRepository = require('../academic/academic.repository');
const classesRepository = require('./classes.repository');

function mapClass(row) {
  return {
    id: row.id,
    sectionId: row.section_id,
    sectionName: row.section_name,
    subjectName: row.subject_name,
    teacherId: row.teacher_id,
    title: row.title,
    status: row.status,
    scheduledAt: row.scheduled_at,
    closedAt: row.closed_at,
  };
}

async function list(teacherId, sectionId) {
  const rows = await classesRepository.findAll(teacherId, sectionId);
  return rows.map(mapClass);
}

async function getById(id, user) {
  const row = await classesRepository.findById(id);
  if (!row) throw new AppError('Clase no encontrada', 404);

  if (user.role === 'teacher' && row.teacher_id !== user.id) {
    throw new AppError('No tiene acceso a esta clase', 403);
  }
  if (user.role === 'student') {
    const enrolled = await academicRepository.isStudentEnrolled(row.section_id, user.id);
    if (!enrolled) throw new AppError('No está inscrito en esta sección', 403);
  }

  return mapClass(row);
}

async function create(data, teacherId) {
  const assigned = await academicRepository.isTeacherAssigned(data.sectionId, teacherId);
  if (!assigned) throw new AppError('No está asignado a esta sección', 403);

  let expiresAt = null;
  if (data.expiresInMinutes) {
    expiresAt = new Date(Date.now() + data.expiresInMinutes * 60 * 1000);
  }

  const row = await classesRepository.create({
    sectionId: data.sectionId,
    teacherId,
    title: data.title,
    expiresAt,
  });

  const full = await classesRepository.findById(row.id);
  return mapClass(full);
}

async function close(id, teacherId) {
  const row = await classesRepository.findById(id);
  if (!row) throw new AppError('Clase no encontrada', 404);
  if (row.teacher_id !== teacherId) throw new AppError('No es el docente de esta clase', 403);

  const closed = await classesRepository.closeClass(id);
  return mapClass({ ...closed, section_name: row.section_name, subject_name: row.subject_name });
}

async function getAttendanceCode(id, teacherId) {
  const row = await classesRepository.findById(id);
  if (!row) throw new AppError('Clase no encontrada', 404);
  if (row.teacher_id !== teacherId) throw new AppError('No es el docente de esta clase', 403);

  const code = await classesRepository.getAttendanceCode(id);
  const count = await classesRepository.countAttendance(id);

  return {
    qrToken: code.qr_token,
    manualCode: code.manual_code,
    expiresAt: code.expires_at,
    isExpired: code.expires_at ? new Date(code.expires_at) < new Date() : false,
    attendanceCount: count,
    classStatus: row.status,
  };
}

async function getAttendance(id, teacherId) {
  const row = await classesRepository.findById(id);
  if (!row) throw new AppError('Clase no encontrada', 404);
  if (row.teacher_id !== teacherId && row.teacher_id !== teacherId) {
    if (row.teacher_id !== teacherId) throw new AppError('No es el docente de esta clase', 403);
  }

  const list = await classesRepository.getAttendanceList(id);
  return list.map((r) => ({
    id: r.id,
    studentId: r.student_id,
    firstName: r.first_name,
    lastName: r.last_name,
    email: r.email,
    registeredAt: r.registered_at,
  }));
}

module.exports = { list, getById, create, close, getAttendanceCode, getAttendance };
