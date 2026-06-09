/**
 * Servicio de registro de asistencia.
 * Valida QR/código, expiración, inscripción y duplicados.
 */
const AppError = require('../../shared/errors/AppError');
const academicRepository = require('../academic/academic.repository');
const attendanceRepository = require('./attendance.repository');

/**
 * Registra asistencia de un estudiante.
 * @param {object} data - { qrToken } o { manualCode }
 * @param {string} studentId
 */
async function register(data, studentId) {
  let codeData;
  if (data.qrToken) {
    codeData = await attendanceRepository.findByQrToken(data.qrToken);
  } else if (data.manualCode) {
    codeData = await attendanceRepository.findByManualCode(data.manualCode);
  } else {
    throw new AppError('Debe proporcionar qrToken o manualCode', 400);
  }

  if (!codeData) throw new AppError('Código de asistencia inválido', 404);
  if (codeData.status === 'closed') throw new AppError('La clase está cerrada', 422);
  if (codeData.expires_at && new Date(codeData.expires_at) < new Date()) {
    throw new AppError('El código de asistencia ha expirado', 422);
  }

  const enrolled = await academicRepository.isStudentEnrolled(codeData.section_id, studentId);
  if (!enrolled) throw new AppError('No está inscrito en la sección de esta clase', 403);

  const alreadyRegistered = await attendanceRepository.exists(codeData.class_id, studentId);
  if (alreadyRegistered) throw new AppError('Ya registró asistencia en esta clase', 409);

  const record = await attendanceRepository.register(codeData.class_id, studentId);

  return {
    id: record.id,
    classId: codeData.class_id,
    classTitle: codeData.title,
    registeredAt: record.registered_at,
  };
}

async function getHistory(studentId) {
  const rows = await attendanceRepository.getHistory(studentId);
  return rows.map((r) => ({
    id: r.id,
    classTitle: r.class_title,
    subjectName: r.subject_name,
    sectionName: r.section_name,
    scheduledAt: r.scheduled_at,
    registeredAt: r.registered_at,
  }));
}

module.exports = { register, getHistory };
