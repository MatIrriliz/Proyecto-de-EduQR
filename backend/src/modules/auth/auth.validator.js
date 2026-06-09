/**
 * Reglas de validación para endpoints de autenticación.
 */
const { body } = require('express-validator');

const loginRules = [
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
  body('password').notEmpty().withMessage('Contraseña requerida'),
];

const refreshRules = [
  body('refreshToken').notEmpty().withMessage('Refresh token requerido'),
];

module.exports = { loginRules, refreshRules };
