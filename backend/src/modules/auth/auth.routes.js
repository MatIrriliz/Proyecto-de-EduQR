/**
 * Rutas del módulo de autenticación.
 */
const { Router } = require('express');
const controller = require('./auth.controller');
const { loginRules, refreshRules } = require('./auth.validator');
const { validate } = require('../../shared/middleware/validate.middleware');
const { authenticate } = require('../../shared/middleware/auth.middleware');

const router = Router();

router.post('/login', loginRules, validate, controller.login);
router.post('/refresh', refreshRules, validate, controller.refresh);
router.post('/logout', controller.logout);
router.get('/me', authenticate, controller.me);

module.exports = router;
