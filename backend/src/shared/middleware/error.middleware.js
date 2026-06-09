/**
 * Middleware centralizado de manejo de errores.
 * Captura todos los errores y devuelve respuestas JSON consistentes.
 */
const AppError = require('../errors/AppError');
const logger = require('../../config/logger');
const { error } = require('../utils/apiResponse');

/**
 * Handler global de errores Express (4 parámetros).
 */
function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    logger.warn('Error operacional', {
      message: err.message,
      statusCode: err.statusCode,
      path: req.path,
    });
    return error(res, err.message, err.statusCode, err.errors);
  }

  // Error de PostgreSQL — violación unique
  if (err.code === '23505') {
    return error(res, 'El registro ya existe', 409);
  }

  logger.error('Error no controlado', {
    message: err.message,
    stack: err.stack,
    path: req.path,
  });

  return error(res, 'Error interno del servidor', 500);
}

/**
 * Handler para rutas no encontradas.
 */
function notFoundHandler(req, res) {
  return error(res, `Ruta no encontrada: ${req.method} ${req.path}`, 404);
}

module.exports = { errorHandler, notFoundHandler };
