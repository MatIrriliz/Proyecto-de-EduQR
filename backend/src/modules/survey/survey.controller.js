/**
 * Controlador HTTP de encuestas.
 */
const surveyService = require('./survey.service');
const { success } = require('../../shared/utils/apiResponse');

async function getByClass(req, res, next) {
  try {
    const survey = await surveyService.getByClassId(req.params.classId, req.user);
    return success(res, survey);
  } catch (e) { next(e); }
}

async function submit(req, res, next) {
  try {
    const result = await surveyService.submitResponses(req.params.id, req.body.responses, req.user);
    return success(res, result, 'Encuesta enviada', 201);
  } catch (e) { next(e); }
}

async function getResults(req, res, next) {
  try {
    const results = await surveyService.getResults(req.params.id, req.user);
    return success(res, results);
  } catch (e) { next(e); }
}

module.exports = { getByClass, submit, getResults };
