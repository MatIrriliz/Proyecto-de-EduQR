# EduQR — Diseño de APIs REST

Base URL: `http://localhost:3000/api/v1`

## Autenticación

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| POST | `/auth/login` | Público | Login con email/password |
| POST | `/auth/refresh` | Público | Renovar access token |
| POST | `/auth/logout` | Auth | Invalidar refresh token |
| GET | `/auth/me` | Auth | Perfil del usuario actual |

### POST /auth/login
```json
// Request
{ "email": "profesor@utem.cl", "password": "secret123" }

// Response 200
{
  "success": true,
  "data": {
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "user": { "id": "uuid", "email": "...", "role": "teacher", "firstName": "...", "lastName": "..." }
  }
}
```

## Usuarios (Root)

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| GET | `/users` | root | Listar usuarios (paginado) |
| POST | `/users` | root | Crear usuario |
| GET | `/users/:id` | root | Obtener usuario |
| PUT | `/users/:id` | root | Actualizar usuario |
| PATCH | `/users/:id/status` | root | Bloquear/desbloquear |
| DELETE | `/users/:id` | root | Eliminar usuario |
| POST | `/users/:id/reset-password` | root | Restablecer contraseña |

## Estructura Académica (Root)

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| GET/POST | `/careers` | root | CRUD carreras |
| GET/PUT/DELETE | `/careers/:id` | root | Carrera específica |
| GET/POST | `/subjects` | root | CRUD asignaturas |
| GET/PUT/DELETE | `/subjects/:id` | root | Asignatura específica |
| GET/POST | `/sections` | root | CRUD secciones |
| GET/PUT/DELETE | `/sections/:id` | root | Sección específica |
| POST | `/sections/:id/students` | root | Inscribir estudiantes |
| DELETE | `/sections/:id/students/:studentId` | root | Desinscribir |
| POST | `/sections/:id/teachers` | root | Asignar docentes |

## Clases (Teacher)

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| GET | `/classes` | teacher | Mis clases |
| POST | `/classes` | teacher | Crear clase |
| GET | `/classes/:id` | teacher, student* | Detalle clase |
| PATCH | `/classes/:id/close` | teacher | Cerrar clase |
| GET | `/classes/:id/attendance-code` | teacher | QR + código manual |
| GET | `/classes/:id/attendance` | teacher | Lista asistencia |

*Student solo si inscrito en la sección.

### POST /classes
```json
{
  "sectionId": "uuid",
  "title": "Introducción a Flutter",
  "expiresInMinutes": 15  // null = sin expiración
}
```

## Asistencia (Student)

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| POST | `/attendance/register` | student | Registrar asistencia |
| GET | `/attendance/history` | student | Historial propio |

### POST /attendance/register
```json
// Por QR token
{ "qrToken": "uuid-token" }

// Por código manual
{ "manualCode": "ABC123" }
```

## Quiz

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| POST | `/quizzes` | teacher | Crear quiz |
| GET | `/quizzes/:id` | teacher, student | Detalle quiz |
| PATCH | `/quizzes/:id/status` | teacher | Abrir/cerrar |
| POST | `/quizzes/:id/attempts` | student | Enviar respuestas |
| GET | `/quizzes/:id/results` | teacher, root | Resultados |
| GET | `/quizzes/history` | student | Historial propio |

### POST /quizzes
```json
{
  "classId": "uuid",
  "maxAttempts": 1,
  "questions": [
    {
      "text": "¿Qué es Widget en Flutter?",
      "options": [
        { "text": "Un componente UI", "isCorrect": true },
        { "text": "Una base de datos", "isCorrect": false }
      ]
    }
  ]
}
```

## Encuestas

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| GET | `/surveys/class/:classId` | student | Encuesta de clase |
| POST | `/surveys/:id/responses` | student | Responder (anónimo) |
| GET | `/surveys/:id/results` | teacher, root | Resultados agregados |

## Estadísticas (Root)

| Método | Endpoint | Rol | Descripción |
|--------|----------|-----|-------------|
| GET | `/stats/global` | root | Dashboard KPIs |

## Códigos de Estado HTTP

| Código | Uso |
|--------|-----|
| 200 | OK |
| 201 | Creado |
| 400 | Validación fallida |
| 401 | No autenticado |
| 403 | Sin permisos |
| 404 | No encontrado |
| 409 | Conflicto (duplicado) |
| 422 | Regla de negocio |
| 500 | Error interno |

## Headers Requeridos

```
Authorization: Bearer <access_token>
Content-Type: application/json
```
