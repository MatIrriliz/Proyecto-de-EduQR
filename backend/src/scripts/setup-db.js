/**
 * Script para ejecutar schema.sql en PostgreSQL.
 * Ejecutar: npm run db:setup
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const fs = require('fs');
const path = require('path');
const { pool } = require('../config/database');
const logger = require('../config/logger');

async function setup() {
  try {
    const schemaPath = path.join(__dirname, '../../database/schema.sql');
    const sql = fs.readFileSync(schemaPath, 'utf8');
    await pool.query(sql);
    logger.info('Schema ejecutado correctamente');
  } catch (err) {
    logger.error('Error ejecutando schema', { error: err.message });
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setup();
