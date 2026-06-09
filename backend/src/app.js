/**
 * Configuración principal de la aplicación Express.
 * Registra middleware global y rutas de todos los módulos.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const { errorHandler, notFoundHandler } = require('./shared/middleware/error.middleware');

// Rutas de módulos
const authRoutes = require('./modules/auth/auth.routes');
const usersRoutes = require('./modules/users/users.routes');
const academicRoutes = require('./modules/academic/academic.routes');
const classesRoutes = require('./modules/classes/classes.routes');
const attendanceRoutes = require('./modules/attendance/attendance.routes');
const quizRoutes = require('./modules/quiz/quiz.routes');
const surveyRoutes = require('./modules/survey/survey.routes');
const statsRoutes = require('./modules/stats/stats.routes');

const app = express();

// Seguridad HTTP
app.use(helmet());
app.use(cors({
  origin: env.cors.origins,
  credentials: true,
}));

// Rate limiting en rutas API
const limiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.max,
  message: { success: false, message: 'Demasiadas solicitudes, intente más tarde' },
});
app.use('/api/', limiter);

// Parsing JSON
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'eduqr-api', timestamp: new Date().toISOString() });
});

// API v1
const apiRouter = express.Router();
apiRouter.use('/auth', authRoutes);
apiRouter.use('/users', usersRoutes);
apiRouter.use('/academic', academicRoutes);
apiRouter.use('/classes', classesRoutes);
apiRouter.use('/attendance', attendanceRoutes);
apiRouter.use('/quizzes', quizRoutes);
apiRouter.use('/surveys', surveyRoutes);
apiRouter.use('/stats', statsRoutes);

app.use('/api/v1', apiRouter);

// Manejo de errores
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
