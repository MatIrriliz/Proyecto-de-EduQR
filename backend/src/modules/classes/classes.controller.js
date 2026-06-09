/**
 * Controlador HTTP de clases.
 */
const classesService = require('./classes.service');
const { success } = require('../../shared/utils/apiResponse');

async function list(req, res, next) {
  try {
    const classes = await classesService.list(req.user.id, req.query.sectionId);
    return success(res, classes);
  } catch (e) { next(e); }
}

async function getById(req, res, next) {
  try {
    const cls = await classesService.getById(req.params.id, req.user);
    return success(res, cls);
  } catch (e) { next(e); }
}

async function create(req, res, next) {
  try {
    const cls = await classesService.create(req.body, req.user.id);
    return success(res, cls, 'Clase creada', 201);
  } catch (e) { next(e); }
}

async function close(req, res, next) {
  try {
    const cls = await classesService.close(req.params.id, req.user.id);
    return success(res, cls, 'Clase cerrada');
  } catch (e) { next(e); }
}

async function getAttendanceCode(req, res, next) {
  try {
    const code = await classesService.getAttendanceCode(req.params.id, req.user.id);
    return success(res, code);
  } catch (e) { next(e); }
}

async function getAttendance(req, res, next) {
  try {
    const list = await classesService.getAttendance(req.params.id, req.user.id);
    return success(res, list);
  } catch (e) { next(e); }
}

module.exports = { list, getById, create, close, getAttendanceCode, getAttendance };
