/**
 * Controlador de estadísticas globales.
 */
const statsService = require('./stats.service');
const { success } = require('../../shared/utils/apiResponse');

async function global(req, res, next) {
  try {
    const stats = await statsService.getGlobalStats();
    return success(res, stats);
  } catch (e) { next(e); }
}

module.exports = { global };
