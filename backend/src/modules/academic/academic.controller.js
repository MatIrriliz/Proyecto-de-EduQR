/**
 * Controlador HTTP de estructura académica.
 */
const academicService = require('./academic.service');
const { success } = require('../../shared/utils/apiResponse');

const careers = {
  list: async (req, res, next) => {
    try { return success(res, await academicService.listCareers()); } catch (e) { next(e); }
  },
  create: async (req, res, next) => {
    try { return success(res, await academicService.createCareer(req.body), 'Carrera creada', 201); } catch (e) { next(e); }
  },
  update: async (req, res, next) => {
    try { return success(res, await academicService.updateCareer(req.params.id, req.body)); } catch (e) { next(e); }
  },
  remove: async (req, res, next) => {
    try { await academicService.deleteCareer(req.params.id); return success(res, null, 'Carrera eliminada'); } catch (e) { next(e); }
  },
};

const subjects = {
  list: async (req, res, next) => {
    try { return success(res, await academicService.listSubjects(req.query.careerId)); } catch (e) { next(e); }
  },
  create: async (req, res, next) => {
    try { return success(res, await academicService.createSubject(req.body), 'Asignatura creada', 201); } catch (e) { next(e); }
  },
  update: async (req, res, next) => {
    try { return success(res, await academicService.updateSubject(req.params.id, req.body)); } catch (e) { next(e); }
  },
  remove: async (req, res, next) => {
    try { await academicService.deleteSubject(req.params.id); return success(res, null, 'Asignatura eliminada'); } catch (e) { next(e); }
  },
};

const sections = {
  list: async (req, res, next) => {
    try { return success(res, await academicService.listSections(req.query.subjectId, req.user)); } catch (e) { next(e); }
  },
  create: async (req, res, next) => {
    try { return success(res, await academicService.createSection(req.body), 'Sección creada', 201); } catch (e) { next(e); }
  },
  update: async (req, res, next) => {
    try { return success(res, await academicService.updateSection(req.params.id, req.body)); } catch (e) { next(e); }
  },
  remove: async (req, res, next) => {
    try { await academicService.deleteSection(req.params.id); return success(res, null, 'Sección eliminada'); } catch (e) { next(e); }
  },
  enrollStudents: async (req, res, next) => {
    try {
      const students = await academicService.enrollStudents(req.params.id, req.body.studentIds);
      return success(res, students, 'Estudiantes inscritos');
    } catch (e) { next(e); }
  },
  unenrollStudent: async (req, res, next) => {
    try {
      await academicService.unenrollStudent(req.params.id, req.params.studentId);
      return success(res, null, 'Estudiante desinscrito');
    } catch (e) { next(e); }
  },
  assignTeachers: async (req, res, next) => {
    try {
      const teachers = await academicService.assignTeachers(req.params.id, req.body.teacherIds);
      return success(res, teachers, 'Docentes asignados');
    } catch (e) { next(e); }
  },
  getStudents: async (req, res, next) => {
    try { return success(res, await academicService.getSectionStudents(req.params.id)); } catch (e) { next(e); }
  },
};

module.exports = { careers, subjects, sections };
