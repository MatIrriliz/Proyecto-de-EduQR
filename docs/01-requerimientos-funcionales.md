# EduQR — Requerimientos Funcionales

## 1. Identificación del Proyecto

| Campo | Valor |
|-------|-------|
| **Nombre** | EduQR |
| **Tipo** | Plataforma educativa universitaria |
| **Objetivo** | Control de asistencia, evaluaciones rápidas y retroalimentación estudiantil |

---

## 2. Módulos Funcionales

### RF-01: Autenticación y Autorización

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-01.1 | El sistema debe permitir inicio de sesión con correo institucional y contraseña | Alta |
| RF-01.2 | El sistema debe validar formato de correo institucional (dominio configurado) | Alta |
| RF-01.3 | El sistema debe emitir tokens JWT con expiración configurable | Alta |
| RF-01.4 | El sistema debe implementar RBAC con roles: `root`, `teacher`, `student` | Alta |
| RF-01.5 | El administrador root debe gestionar recuperación de contraseñas | Alta |
| RF-01.6 | El sistema debe bloquear cuentas deshabilitadas | Alta |
| RF-01.7 | El sistema debe registrar intentos fallidos de login | Media |

### RF-02: Gestión de Usuarios (Root)

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-02.1 | Crear, editar, bloquear y eliminar usuarios | Alta |
| RF-02.2 | Crear cuentas de docentes y estudiantes | Alta |
| RF-02.3 | Asignar estudiantes a secciones | Alta |
| RF-02.4 | Asignar docentes a secciones | Alta |
| RF-02.5 | Visualizar estadísticas globales del sistema | Media |
| RF-02.6 | Restablecer contraseña de cualquier usuario | Alta |

### RF-03: Estructura Académica

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-03.1 | Administrar carreras (CRUD) | Alta |
| RF-03.2 | Administrar asignaturas vinculadas a carreras | Alta |
| RF-03.3 | Administrar secciones vinculadas a asignaturas | Alta |
| RF-03.4 | Jerarquía: Carrera → Asignatura → Sección → Estudiantes | Alta |

### RF-04: Gestión de Clases (Docente)

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-04.1 | Crear clases asociadas a asignatura y sección | Alta |
| RF-04.2 | Generar QR único por clase | Alta |
| RF-04.3 | Generar código manual alternativo (6 dígitos) | Alta |
| RF-04.4 | Configurar expiración opcional del QR/código | Alta |
| RF-04.5 | Cerrar clases manualmente | Alta |
| RF-04.6 | Gestionar clases por sección o de forma unificada | Media |
| RF-04.7 | Revisar lista de asistencia por clase | Alta |

### RF-05: Registro de Asistencia (Estudiante)

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-05.1 | Registrar asistencia escaneando QR | Alta |
| RF-05.2 | Registrar asistencia ingresando código manual | Alta |
| RF-05.3 | Permitir solo un registro por estudiante por clase | Alta |
| RF-05.4 | Rechazar registro si QR/código expiró | Alta |
| RF-05.5 | Rechazar registro si clase está cerrada | Alta |
| RF-05.6 | Asociar asistencia a cuenta autenticada del estudiante | Alta |
| RF-05.7 | Consultar historial de asistencia propio | Alta |

### RF-06: Quiz de Sesión

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-06.1 | Docente crea quiz de selección múltiple (máx. 10 preguntas) | Alta |
| RF-06.2 | Quiz obligatorio para estudiantes de la sección | Alta |
| RF-06.3 | Configurar cantidad de intentos (default: 1) | Alta |
| RF-06.4 | Sin límite de tiempo por intento | Alta |
| RF-06.5 | Docente controla apertura y cierre del quiz | Alta |
| RF-06.6 | Calcular puntaje automáticamente | Alta |
| RF-06.7 | No afectar notas oficiales del sistema académico | Alta |
| RF-06.8 | Estudiante consulta historial y puntajes | Alta |
| RF-06.9 | Root y docente visualizan resultados agregados | Alta |

### RF-07: Encuestas de Retroalimentación

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-07.1 | Encuestas opcionales y anónimas | Alta |
| RF-07.2 | Preguntas iniciales predefinidas configurables | Alta |
| RF-07.3 | No afectar calificaciones | Alta |
| RF-07.4 | Resultados visibles por docente y administrador sin identidad | Alta |
| RF-07.5 | Estudiante responde una vez por encuesta/clase | Alta |

### RF-08: Reportes y Estadísticas

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-08.1 | Root: dashboard con métricas globales | Media |
| RF-08.2 | Docente: asistencia, quiz y encuestas por clase | Alta |
| RF-08.3 | Estudiante: historial personal de asistencia y quiz | Alta |

---

## 3. Reglas de Negocio

| ID | Regla |
|----|-------|
| RN-01 | Un estudiante solo accede a asignaturas/secciones donde está inscrito |
| RN-02 | Un docente solo gestiona secciones asignadas |
| RN-03 | QR y código manual son equivalentes para una misma clase |
| RN-04 | Código manual: 6 caracteres alfanuméricos mayúsculas |
| RN-05 | Quiz: mínimo 1 pregunta, máximo 10 |
| RN-06 | Cada opción de quiz tiene exactamente una respuesta correcta |
| RN-07 | Encuesta: respuestas almacenadas sin `student_id` |
| RN-08 | Correo institucional debe pertenecer al dominio configurado |

---

## 4. Actores del Sistema

| Actor | Descripción |
|-------|-------------|
| **Administrador Root** | Gestión total del sistema |
| **Profesor/Docente** | Gestión de clases, asistencia, quiz y encuestas |
| **Estudiante** | Registro de asistencia, quiz y encuestas |
