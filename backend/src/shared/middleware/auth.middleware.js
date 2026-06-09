/**
 * Middleware de autenticación JWT.
 * Verifica el token Bearer y adjunta el usuario al request.
 */
const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const AppError = require('../errors/AppError');
const { query } = require('../../config/database');

/**
 * Autentica solicitudes mediante JWT en header Authorization.
 */
async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new AppError('Token de autenticación requerido', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, env.jwt.secret);

    const result = await query(
      'SELECT id, email, first_name, last_name, role, is_active FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      throw new AppError('Usuario no encontrado', 401);
    }

    const user = result.rows[0];
    if (!user.is_active) {
      throw new AppError('Cuenta deshabilitada. Contacte al administrador.', 403);
    }

    req.user = {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
    };

    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return next(new AppError('Token inválido o expirado', 401));
    }
    next(err);
  }
}

module.exports = { authenticate };
