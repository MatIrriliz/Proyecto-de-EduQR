/**
 * Utilidades para respuestas HTTP estandarizadas.
 * Garantiza formato JSON consistente en toda la API.
 */

/**
 * Respuesta exitosa.
 * @param {import('express').Response} res
 * @param {*} data - Payload de datos
 * @param {string} message - Mensaje opcional
 * @param {number} statusCode - Código HTTP (default 200)
 * @param {object|null} meta - Metadatos de paginación
 */
function success(res, data, message = 'Operación exitosa', statusCode = 200, meta = null) {
  const body = { success: true, message, data };
  if (meta) body.meta = meta;
  return res.status(statusCode).json(body);
}

/**
 * Respuesta de error.
 * @param {import('express').Response} res
 * @param {string} message
 * @param {number} statusCode
 * @param {Array|null} errors
 */
function error(res, message, statusCode = 500, errors = null) {
  const body = { success: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
}

module.exports = { success, error };
