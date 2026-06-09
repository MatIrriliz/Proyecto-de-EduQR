/**
 * Validadores del módulo de usuarios.
 */
const { body, param } = require('express-validator');

const createRules = [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').isLength({ min: 8 }).withMessage('Mínimo 8 caracteres'),
  body('firstName').trim().notEmpty().withMessage('Nombre requerido'),
  body('lastName').trim().notEmpty().withMessage('Apellido requerido'),
  body('role').isIn(['root', 'teacher', 'student']).withMessage('Rol inválido'),
];

const updateRules = [
  param('id').isUUID().withMessage('ID inválido'),
  body('firstName').optional().trim().notEmpty(),
  body('lastName').optional().trim().notEmpty(),
  body('role').optional().isIn(['root', 'teacher', 'student']),
];

const idParam = [param('id').isUUID().withMessage('ID inválido')];

module.exports = { createRules, updateRules, idParam };
