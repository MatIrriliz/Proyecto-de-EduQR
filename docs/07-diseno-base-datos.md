# EduQR — Diseño de Base de Datos PostgreSQL

Ver script completo en: `backend/database/schema.sql` y `backend/database/seed.sql`

## Tipos Enumerados

```sql
CREATE TYPE user_role AS ENUM ('root', 'teacher', 'student');
CREATE TYPE class_status AS ENUM ('open', 'closed');
CREATE TYPE quiz_status AS ENUM ('draft', 'open', 'closed');
CREATE TYPE survey_question_type AS ENUM ('comprehension', 'rubric_compliance', 'custom');
```

## Tablas Principales

### users
Almacena todos los usuarios del sistema con rol RBAC.

### careers, subjects, sections
Jerarquía académica: Carrera → Asignatura → Sección.

### section_students, section_teachers
Tablas pivote N:M para inscripciones y asignaciones.

### classes
Sesiones de clase creadas por docentes.

### attendance_codes
QR token (UUID) y código manual (6 chars) con expiración opcional.

### attendance
Registro único por (class_id, student_id).

### quizzes, quiz_questions, quiz_options
Evaluaciones de selección múltiple.

### quiz_attempts, quiz_answers
Intentos y respuestas con puntaje calculado.

### surveys, survey_questions, survey_responses
Encuestas anónimas sin referencia a estudiante.

## Índices

| Tabla | Índice | Propósito |
|-------|--------|-----------|
| users | email | Login rápido |
| attendance_codes | qr_token, manual_code | Búsqueda al registrar |
| attendance | (class_id, student_id) UNIQUE | Prevenir duplicados |
| classes | section_id, teacher_id | Filtros docente |
| quiz_attempts | (quiz_id, student_id) | Historial |

## Integridad Referencial

- `ON DELETE RESTRICT` en tablas académicas para evitar pérdida de datos
- `ON DELETE CASCADE` en respuestas de quiz/encuesta
- Check constraints: max 10 preguntas por quiz (validado en aplicación)

## Vistas Útiles

```sql
-- Asistencia por sección
CREATE VIEW v_attendance_summary AS ...

-- Resultados quiz agregados
CREATE VIEW v_quiz_results AS ...

-- Encuestas anónimas agregadas
CREATE VIEW v_survey_results AS ...
```
