/**
 * Controlador HTTP de asistencia.
 */
const attendanceService = require('./attendance.service');
const { success } = require('../../shared/utils/apiResponse');

async function register(req, res, next) {
  try {
    const result = await attendanceService.register(req.body, req.user.id);
    return success(res, result, 'Asistencia registrada', 201);
  } catch (e) { next(e); }
}

async function history(req, res, next) {
  try {
    const records = await attendanceService.getHistory(req.user.id);
    return success(res, records);
  } catch (e) { next(e); }
}

module.exports = { register, history };
