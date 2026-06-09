/**
 * Controlador HTTP de quiz.
 */
const quizService = require('./quiz.service');
const { success } = require('../../shared/utils/apiResponse');

async function create(req, res, next) {
  try {
    const quiz = await quizService.create(req.body, req.user.id);
    return success(res, quiz, 'Quiz creado', 201);
  } catch (e) { next(e); }
}

async function getById(req, res, next) {
  try {
    const quiz = await quizService.getById(req.params.id, req.user);
    return success(res, quiz);
  } catch (e) { next(e); }
}

async function updateStatus(req, res, next) {
  try {
    const result = await quizService.updateStatus(req.params.id, req.body.status, req.user.id);
    return success(res, result, 'Estado actualizado');
  } catch (e) { next(e); }
}

async function submitAttempt(req, res, next) {
  try {
    const result = await quizService.submitAttempt(req.params.id, req.body.answers, req.user.id);
    return success(res, result, 'Quiz enviado', 201);
  } catch (e) { next(e); }
}

async function getResults(req, res, next) {
  try {
    const results = await quizService.getResults(req.params.id, req.user);
    return success(res, results);
  } catch (e) { next(e); }
}

async function history(req, res, next) {
  try {
    const records = await quizService.getHistory(req.user.id);
    return success(res, records);
  } catch (e) { next(e); }
}

module.exports = { create, getById, updateStatus, submitAttempt, getResults, history };
