/**
 * Rutas del módulo de encuestas.
 */
const { Router } = require('express');
const controller = require('./survey.controller');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');
const { param } = require('express-validator');
const { validate } = require('../../shared/middleware/validate.middleware');

const router = Router();
router.use(authenticate);

router.get('/class/:classId', authorize('student', 'teacher'), param('classId').isUUID(), validate, controller.getByClass);
router.post('/:id/responses', authorize('student'), param('id').isUUID(), validate, controller.submit);
router.get('/:id/results', authorize('teacher', 'root'), param('id').isUUID(), validate, controller.getResults);

module.exports = router;
