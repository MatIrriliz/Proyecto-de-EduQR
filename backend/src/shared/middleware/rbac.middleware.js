/**
 * Middleware RBAC (Role-Based Access Control).
 * Restringe endpoints según el rol del usuario autenticado.
 */

/**
 * Crea middleware que permite solo los roles especificados.
 * @param {...string} allowedRoles - Roles permitidos (root, teacher, student)
 * @returns {import('express').RequestHandler}
 */
function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new (require('../errors/AppError'))('No autenticado', 401));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new (require('../errors/AppError'))('No tiene permisos para esta acción', 403));
    }
    next();
  };
}

module.exports = { authorize };
