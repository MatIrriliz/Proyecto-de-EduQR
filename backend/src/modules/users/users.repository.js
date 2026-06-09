/**
 * Repositorio de usuarios.
 * Operaciones CRUD sobre la tabla users.
 */
const { query } = require('../../config/database');

async function findAll({ offset, limit, role, search }) {
  let where = 'WHERE 1=1';
  const params = [];
  let idx = 1;

  if (role) {
    where += ` AND role = $${idx++}`;
    params.push(role);
  }
  if (search) {
    where += ` AND (email ILIKE $${idx} OR first_name ILIKE $${idx} OR last_name ILIKE $${idx})`;
    params.push(`%${search}%`);
    idx++;
  }

  const countResult = await query(`SELECT COUNT(*) FROM users ${where}`, params);
  const total = parseInt(countResult.rows[0].count, 10);

  params.push(limit, offset);
  const result = await query(
    `SELECT id, email, first_name, last_name, role, is_active, created_at
     FROM users ${where}
     ORDER BY created_at DESC
     LIMIT $${idx++} OFFSET $${idx}`,
    params
  );

  return { users: result.rows, total };
}

async function findById(id) {
  const result = await query(
    'SELECT id, email, first_name, last_name, role, is_active, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}

async function create({ email, passwordHash, firstName, lastName, role }) {
  const result = await query(
    `INSERT INTO users (email, password_hash, first_name, last_name, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, email, first_name, last_name, role, is_active, created_at`,
    [email.toLowerCase(), passwordHash, firstName, lastName, role]
  );
  return result.rows[0];
}

async function update(id, { firstName, lastName, role }) {
  const result = await query(
    `UPDATE users SET first_name = COALESCE($2, first_name),
     last_name = COALESCE($3, last_name), role = COALESCE($4, role)
     WHERE id = $1
     RETURNING id, email, first_name, last_name, role, is_active`,
    [id, firstName, lastName, role]
  );
  return result.rows[0] || null;
}

async function updateStatus(id, isActive) {
  const result = await query(
    'UPDATE users SET is_active = $2 WHERE id = $1 RETURNING id, is_active',
    [id, isActive]
  );
  return result.rows[0] || null;
}

async function updatePassword(id, passwordHash) {
  await query('UPDATE users SET password_hash = $2 WHERE id = $1', [id, passwordHash]);
}

async function remove(id) {
  const result = await query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
  return result.rows[0] || null;
}

module.exports = { findAll, findById, create, update, updateStatus, updatePassword, remove };
