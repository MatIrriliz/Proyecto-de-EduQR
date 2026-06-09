/**
 * Repositorio de autenticación.
 * Acceso a datos de usuarios y tokens de refresco.
 */
const { query } = require('../../config/database');

/**
 * Busca usuario por email para login.
 * @param {string} email
 */
async function findByEmail(email) {
  const result = await query(
    'SELECT * FROM users WHERE email = $1',
    [email.toLowerCase()]
  );
  return result.rows[0] || null;
}

/**
 * Busca usuario por ID.
 * @param {string} id
 */
async function findById(id) {
  const result = await query(
    'SELECT id, email, first_name, last_name, role, is_active, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}

/**
 * Guarda un refresh token hasheado.
 */
async function saveRefreshToken(userId, tokenHash, expiresAt) {
  await query(
    'INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
    [userId, tokenHash, expiresAt]
  );
}

/**
 * Busca refresh token válido.
 */
async function findRefreshToken(tokenHash) {
  const result = await query(
    `SELECT rt.*, u.id as user_id, u.email, u.role, u.is_active
     FROM refresh_tokens rt
     JOIN users u ON u.id = rt.user_id
     WHERE rt.token_hash = $1 AND rt.expires_at > NOW()`,
    [tokenHash]
  );
  return result.rows[0] || null;
}

/**
 * Elimina refresh token (logout).
 */
async function deleteRefreshToken(tokenHash) {
  await query('DELETE FROM refresh_tokens WHERE token_hash = $1', [tokenHash]);
}

/**
 * Elimina todos los refresh tokens de un usuario.
 */
async function deleteAllRefreshTokens(userId) {
  await query('DELETE FROM refresh_tokens WHERE user_id = $1', [userId]);
}

module.exports = {
  findByEmail,
  findById,
  saveRefreshToken,
  findRefreshToken,
  deleteRefreshToken,
  deleteAllRefreshTokens,
};
