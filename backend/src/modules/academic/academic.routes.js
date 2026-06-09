/**
 * Rutas de estructura académica.
 * CRUD root; lectura filtrada por rol para teacher/student.
 */
const { Router } = require('express');
const controller = require('./academic.controller');
const { authenticate } = require('../../shared/middleware/auth.middleware');
const { authorize } = require('../../shared/middleware/rbac.middleware');
const { body, param } = require('express-validator');
const { validate } = require('../../shared/middleware/validate.middleware');

const router = Router();
router.use(authenticate);

// Carreras — solo root
router.get('/careers', authorize('root', 'teacher', 'student'), controller.careers.list);
router.post('/careers', authorize('root'), body('name').notEmpty(), body('code').notEmpty(), validate, controller.careers.create);
router.put('/careers/:id', authorize('root'), param('id').isUUID(), validate, controller.careers.update);
router.delete('/careers/:id', authorize('root'), param('id').isUUID(), validate, controller.careers.remove);

// Asignaturas
router.get('/subjects', authorize('root', 'teacher', 'student'), controller.subjects.list);
router.post('/subjects', authorize('root'), body('careerId').isUUID(), body('name').notEmpty(), body('code').notEmpty(), validate, controller.subjects.create);
router.put('/subjects/:id', authorize('root'), param('id').isUUID(), validate, controller.subjects.update);
router.delete('/subjects/:id', authorize('root'), param('id').isUUID(), validate, controller.subjects.remove);

// Secciones
router.get('/sections', authorize('root', 'teacher', 'student'), controller.sections.list);
router.post('/sections', authorize('root'), body('subjectId').isUUID(), body('name').notEmpty(), body('semester').notEmpty(), validate, controller.sections.create);
router.put('/sections/:id', authorize('root'), param('id').isUUID(), validate, controller.sections.update);
router.delete('/sections/:id', authorize('root'), param('id').isUUID(), validate, controller.sections.remove);
router.get('/sections/:id/students', authorize('root', 'teacher'), param('id').isUUID(), validate, controller.sections.getStudents);
router.post('/sections/:id/students', authorize('root'), param('id').isUUID(), body('studentIds').isArray(), validate, controller.sections.enrollStudents);
router.delete('/sections/:id/students/:studentId', authorize('root'), param('id').isUUID(), param('studentId').isUUID(), validate, controller.sections.unenrollStudent);
router.post('/sections/:id/teachers', authorize('root'), param('id').isUUID(), body('teacherIds').isArray(), validate, controller.sections.assignTeachers);

module.exports = router;
