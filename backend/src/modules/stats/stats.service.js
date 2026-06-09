/**
 * Servicio de estadísticas globales (Root).
 */
const { query } = require('../../config/database');

async function getGlobalStats() {
  const [users, classes, attendance, quizzes, surveys] = await Promise.all([
    query(`SELECT role, COUNT(*) as count FROM users WHERE is_active = true GROUP BY role`),
    query('SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE status = \'open\') as open FROM classes'),
    query('SELECT COUNT(*) as total FROM attendance'),
    query(`SELECT COUNT(*) as total FROM quiz_attempts`),
    query('SELECT COUNT(*) as total FROM survey_responses'),
  ]);

  const usersByRole = {};
  users.rows.forEach((r) => { usersByRole[r.role] = parseInt(r.count, 10); });

  return {
    users: {
      total: Object.values(usersByRole).reduce((a, b) => a + b, 0),
      byRole: usersByRole,
    },
    classes: {
      total: parseInt(classes.rows[0].total, 10),
      open: parseInt(classes.rows[0].open, 10),
    },
    attendance: {
      totalRegistrations: parseInt(attendance.rows[0].total, 10),
    },
    quizzes: {
      totalAttempts: parseInt(quizzes.rows[0].total, 10),
    },
    surveys: {
      totalResponses: parseInt(surveys.rows[0].total, 10),
    },
  };
}

module.exports = { getGlobalStats };
