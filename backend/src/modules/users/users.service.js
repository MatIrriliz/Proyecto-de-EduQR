/**
 * Servicio de gestión de usuarios (Root).
 * Creación, edición, bloqueo y recuperación de contraseñas.
 */
const bcrypt = require('bcrypt');
const AppError = require('../../shared/errors/AppError');
const { parsePagination, paginationMeta } = require('../../shared/utils/pagination');
const { validateInstitutionalEmail } = require('../auth/auth.service');
const usersRepository = require('./users.repository');
const authRepository = require('../auth/auth.repository');

const BCRYPT_ROUNDS = 12;

function mapUser(row) {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    role: row.role,
    isActive: row.is_active,
    createdAt: row.created_at,
  };
}

async function list(query) {
  const { page, limit, offset } = parsePagination(query);
  const { users, total } = await usersRepository.findAll({
    offset,
    limit,
    role: query.role,
    search: query.search,
  });
  return {
    users: users.map(mapUser),
    meta: paginationMeta(page, limit, total),
  };
}

async function getById(id) {
  const user = await usersRepository.findById(id);
  if (!user) throw new AppError('Usuario no encontrado', 404);
  return mapUser(user);
}

async function create(data) {
  if (!validateInstitutionalEmail(data.email)) {
    throw new AppError('Debe usar correo institucional válido', 400);
  }
  const passwordHash = await bcrypt.hash(data.password, BCRYPT_ROUNDS);
  const user = await usersRepository.create({
    email: data.email,
    passwordHash,
    firstName: data.firstName,
    lastName: data.lastName,
    role: data.role,
  });
  return mapUser(user);
}

async function update(id, data) {
  const user = await usersRepository.update(id, data);
  if (!user) throw new AppError('Usuario no encontrado', 404);
  return mapUser(user);
}

async function toggleStatus(id, isActive) {
  const user = await usersRepository.updateStatus(id, isActive);
  if (!user) throw new AppError('Usuario no encontrado', 404);
  if (!isActive) await authRepository.deleteAllRefreshTokens(id);
  return { id: user.id, isActive: user.is_active };
}

async function resetPassword(id) {
  const user = await usersRepository.findById(id);
  if (!user) throw new AppError('Usuario no encontrado', 404);

  const tempPassword = `Temp${Math.random().toString(36).slice(2, 10)}!`;
  const passwordHash = await bcrypt.hash(tempPassword, BCRYPT_ROUNDS);
  await usersRepository.updatePassword(id, passwordHash);
  await authRepository.deleteAllRefreshTokens(id);

  return { temporaryPassword: tempPassword };
}

async function remove(id) {
  const user = await usersRepository.remove(id);
  if (!user) throw new AppError('Usuario no encontrado', 404);
}

module.exports = { list, getById, create, update, toggleStatus, resetPassword, remove };
