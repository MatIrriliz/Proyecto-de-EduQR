/**
 * Rutas del módulo de usuarios — solo accesible por root.
 */
const { Router } = require('express');
const controller = require('./users.controller');
const { createRules, updateRules, idParam } = require('./users.validator');
const { validate } = require('../../shared/middleware/validate.middleware');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');
const { body } = require('express-validator');

const router = Router();

router.use(authenticate, authorize('root'));

router.get('/', controller.list);
router.post('/', createRules, validate, controller.create);
router.get('/:id', idParam, validate, controller.getById);
router.put('/:id', updateRules, validate, controller.update);
router.patch('/:id/status', idParam, body('isActive').isBoolean(), validate, controller.toggleStatus);
router.post('/:id/reset-password', idParam, validate, controller.resetPassword);
router.delete('/:id', idParam, validate, controller.remove);

module.exports = router;
