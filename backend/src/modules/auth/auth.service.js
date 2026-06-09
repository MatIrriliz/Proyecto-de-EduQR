/**
 * Servicio de autenticación.
 * Lógica de negocio: login, tokens JWT, refresh y logout.
 */
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const env = require('../../config/env');
const AppError = require('../../shared/errors/AppError');
const authRepository = require('./auth.repository');

/**
 * Genera par de tokens JWT (access + refresh).
 * @param {object} user - Usuario autenticado
 */
function generateTokens(user) {
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    env.jwt.secret,
    { expiresIn: env.jwt.accessExpires }
  );

  const refreshToken = jwt.sign(
    { userId: user.id, type: 'refresh' },
    env.jwt.secret,
    { expiresIn: env.jwt.refreshExpires }
  );

  return { accessToken, refreshToken };
}

/**
 * Valida formato de correo institucional.
 * @param {string} email
 */
function validateInstitutionalEmail(email) {
  const domain = env.institution.emailDomain;
  const regex = new RegExp(`^[a-zA-Z0-9._%+-]+@${domain.replace('.', '\\.')}$`);
  return regex.test(email);
}

/**
 * Inicia sesión con email y contraseña.
 */
async function login(email, password) {
  if (!validateInstitutionalEmail(email)) {
    throw new AppError(`Debe usar un correo institucional @${env.institution.emailDomain}`, 400);
  }

  const user = await authRepository.findByEmail(email);
  if (!user) {
    throw new AppError('Credenciales inválidas', 401);
  }

  if (!user.is_active) {
    throw new AppError('Cuenta deshabilitada. Contacte al administrador.', 403);
  }

  const validPassword = await bcrypt.compare(password, user.password_hash);
  if (!validPassword) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const tokens = generateTokens(user);
  const refreshHash = crypto.createHash('sha256').update(tokens.refreshToken).digest('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await authRepository.saveRefreshToken(user.id, refreshHash, expiresAt);

  return {
    ...tokens,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
    },
  };
}

/**
 * Renueva el access token usando refresh token.
 */
async function refresh(refreshToken) {
  const refreshHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
  const stored = await authRepository.findRefreshToken(refreshHash);

  if (!stored) {
    throw new AppError('Refresh token inválido o expirado', 401);
  }

  if (!stored.is_active) {
    throw new AppError('Cuenta deshabilitada', 403);
  }

  try {
    jwt.verify(refreshToken, env.jwt.secret);
  } catch {
    throw new AppError('Refresh token inválido', 401);
  }

  const accessToken = jwt.sign(
    { userId: stored.user_id, role: stored.role },
    env.jwt.secret,
    { expiresIn: env.jwt.accessExpires }
  );

  return { accessToken };
}

/**
 * Cierra sesión invalidando el refresh token.
 */
async function logout(refreshToken) {
  const refreshHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
  await authRepository.deleteRefreshToken(refreshHash);
}

/**
 * Obtiene perfil del usuario autenticado.
 */
async function getProfile(userId) {
  const user = await authRepository.findById(userId);
  if (!user) throw new AppError('Usuario no encontrado', 404);

  return {
    id: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    role: user.role,
    isActive: user.is_active,
    createdAt: user.created_at,
  };
}

module.exports = { login, refresh, logout, getProfile, validateInstitutionalEmail };
