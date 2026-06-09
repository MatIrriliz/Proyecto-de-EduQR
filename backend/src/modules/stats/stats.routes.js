/**
 * Rutas de estadísticas — solo root.
 */
const { Router } = require('express');
const controller = require('./stats.controller');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');

const router = Router();
router.use(authenticate, authorize('root'));
router.get('/global', controller.global);

module.exports = router;
