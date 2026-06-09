/**
 * Rutas de asistencia — solo estudiantes.
 */
const { Router } = require('express');
const controller = require('./attendance.controller');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');

const router = Router();
router.use(authenticate, authorize('student'));

router.post('/register', controller.register);
router.get('/history', controller.history);

module.exports = router;
