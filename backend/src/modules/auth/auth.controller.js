/**
 * Controlador de autenticación.
 * Maneja requests HTTP de login, refresh, logout y perfil.
 */
const authService = require('./auth.service');
const { success } = require('../../shared/utils/apiResponse');

/**
 * POST /auth/login
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return success(res, result, 'Inicio de sesión exitoso');
  } catch (err) {
    next(err);
  }
}

/**
 * POST /auth/refresh
 */
async function refresh(req, res, next) {
  try {
    const { refreshToken } = req.body;
    const result = await authService.refresh(refreshToken);
    return success(res, result, 'Token renovado');
  } catch (err) {
    next(err);
  }
}

/**
 * POST /auth/logout
 */
async function logout(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) await authService.logout(refreshToken);
    return success(res, null, 'Sesión cerrada');
  } catch (err) {
    next(err);
  }
}

/**
 * GET /auth/me
 */
async function me(req, res, next) {
  try {
    const profile = await authService.getProfile(req.user.id);
    return success(res, profile);
  } catch (err) {
    next(err);
  }
}

module.exports = { login, refresh, logout, me };
