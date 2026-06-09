/**
 * Rutas del módulo de clases.
 */
const { Router } = require('express');
const controller = require('./classes.controller');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');
const { body, param } = require('express-validator');
const { validate } = require('../../shared/middleware/validate.middleware');

const router = Router();
router.use(authenticate);

router.get('/', authorize('teacher'), controller.list);
router.post('/', authorize('teacher'), body('sectionId').isUUID(), body('title').notEmpty(), validate, controller.create);
router.get('/:id', authorize('teacher', 'student'), param('id').isUUID(), validate, controller.getById);
router.patch('/:id/close', authorize('teacher'), param('id').isUUID(), validate, controller.close);
router.get('/:id/attendance-code', authorize('teacher'), param('id').isUUID(), validate, controller.getAttendanceCode);
router.get('/:id/attendance', authorize('teacher'), param('id').isUUID(), validate, controller.getAttendance);

module.exports = router;
