/**
 * Utilidades de paginación para listados de la API.
 */

/**
 * Parsea parámetros de paginación desde query string.
 * @param {object} query - req.query
 * @returns {{ page: number, limit: number, offset: number }}
 */
function parsePagination(query) {
  const page = Math.max(1, parseInt(query.page || '1', 10));
  const limit = Math.min(100, Math.max(1, parseInt(query.limit || '20', 10)));
  const offset = (page - 1) * limit;
  return { page, limit, offset };
}

/**
 * Construye metadatos de paginación para la respuesta.
 * @param {number} page
 * @param {number} limit
 * @param {number} total
 */
function paginationMeta(page, limit, total) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  };
}

module.exports = { parsePagination, paginationMeta };
