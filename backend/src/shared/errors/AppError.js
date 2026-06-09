/**
 * Error de aplicación personalizado.
 * Permite distinguir errores de negocio de errores técnicos.
 */
class AppError extends Error {
  /**
   * @param {string} message - Mensaje descriptivo del error
   * @param {number} statusCode - Código HTTP
   * @param {Array|null} errors - Detalles de validación opcionales
   */
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
