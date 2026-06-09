/**
 * Controlador HTTP del módulo de usuarios.
 */
const usersService = require('./users.service');
const { success } = require('../../shared/utils/apiResponse');

async function list(req, res, next) {
  try {
    const result = await usersService.list(req.query);
    return success(res, result.users, 'Usuarios obtenidos', 200, result.meta);
  } catch (err) {
    next(err);
  }
}

async function getById(req, res, next) {
  try {
    const user = await usersService.getById(req.params.id);
    return success(res, user);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const user = await usersService.create(req.body);
    return success(res, user, 'Usuario creado', 201);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const user = await usersService.update(req.params.id, req.body);
    return success(res, user, 'Usuario actualizado');
  } catch (err) {
    next(err);
  }
}

async function toggleStatus(req, res, next) {
  try {
    const result = await usersService.toggleStatus(req.params.id, req.body.isActive);
    return success(res, result, req.body.isActive ? 'Usuario activado' : 'Usuario bloqueado');
  } catch (err) {
    next(err);
  }
}

async function resetPassword(req, res, next) {
  try {
    const result = await usersService.resetPassword(req.params.id);
    return success(res, result, 'Contraseña restablecida');
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await usersService.remove(req.params.id);
    return success(res, null, 'Usuario eliminado');
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getById, create, update, toggleStatus, resetPassword, remove };
