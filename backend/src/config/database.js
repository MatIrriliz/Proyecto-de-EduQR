/**
 * Pool de conexiones PostgreSQL.
 * Reutiliza conexiones para mejor rendimiento bajo carga.
 */
const { Pool } = require('pg');
const env = require('./env');
const logger = require('./logger');

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.database,
  user: env.db.user,
  password: env.db.password,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  logger.error('Error inesperado en pool PostgreSQL', { error: err.message });
});

/**
 * Ejecuta una consulta SQL parametrizada.
 * @param {string} text - Consulta SQL
 * @param {Array} params - Parámetros de la consulta
 * @returns {Promise<import('pg').QueryResult>}
 */
async function query(text, params) {
  const start = Date.now();
  const result = await pool.query(text, params);
  const duration = Date.now() - start;
  if (duration > 200) {
    logger.warn('Consulta lenta detectada', { duration, text: text.substring(0, 80) });
  }
  return result;
}

module.exports = { pool, query };
