/**
 * Middleware de validación usando express-validator.
 * Ejecuta las reglas definidas y retorna errores formateados.
 */
const { validationResult } = require('express-validator');
const AppError = require('../errors/AppError');

/**
 * Valida el resultado de express-validator en la request.
 */
function validate(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array().map((e) => ({
      field: e.path,
      message: e.msg,
    }));
    return next(new AppError('Error de validación', 400, errors));
  }
  next();
}

module.exports = { validate };
