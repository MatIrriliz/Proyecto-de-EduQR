/**
 * Rutas del módulo de quiz.
 */
const { Router } = require('express');
const controller = require('./quiz.controller');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');
const { param, body } = require('express-validator');
const { validate } = require('../../shared/middleware/validate.middleware');

const router = Router();
router.use(authenticate);

router.post('/', authorize('teacher'), controller.create);
router.get('/history', authorize('student'), controller.history);
router.get('/:id', authorize('teacher', 'student'), param('id').isUUID(), validate, controller.getById);
router.patch('/:id/status', authorize('teacher'), param('id').isUUID(), body('status').isIn(['draft', 'open', 'closed']), validate, controller.updateStatus);
router.post('/:id/attempts', authorize('student'), param('id').isUUID(), body('answers').isArray(), validate, controller.submitAttempt);
router.get('/:id/results', authorize('teacher', 'root'), param('id').isUUID(), validate, controller.getResults);

module.exports = router;
