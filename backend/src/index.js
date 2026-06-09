/**
 * Punto de entrada del servidor EduQR API.
 * Inicia Express y verifica conexión a PostgreSQL.
 */
const app = require('./app');
const env = require('./config/env');
const logger = require('./config/logger');
const { pool } = require('./config/database');

async function start() {
  try {
    // Verificar conexión a BD
    await pool.query('SELECT NOW()');
    logger.info('Conexión a PostgreSQL establecida');

    app.listen(env.port, () => {
      logger.info(`EduQR API ejecutándose en puerto ${env.port}`, {
        environment: env.nodeEnv,
        url: `http://localhost:${env.port}`,
      });
    });
  } catch (err) {
    logger.error('Error al iniciar servidor', { error: err.message });
    process.exit(1);
  }
}

start();
