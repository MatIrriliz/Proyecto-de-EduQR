# EduQR — Casos de Uso

## Diagrama General

```mermaid
graph TB
    Root((Administrador Root))
    Teacher((Docente))
    Student((Estudiante))

    Root --> UC01[UC-01 Gestionar Usuarios]
    Root --> UC02[UC-02 Gestionar Estructura Académica]
    Root --> UC03[UC-03 Ver Estadísticas Globales]
    Root --> UC04[UC-04 Recuperar Contraseña]

    Teacher --> UC05[UC-05 Gestionar Clases]
    Teacher --> UC06[UC-06 Generar QR/Código]
    Teacher --> UC07[UC-07 Gestionar Quiz]
    Teacher --> UC08[UC-08 Ver Resultados]

    Student --> UC09[UC-09 Registrar Asistencia]
    Student --> UC10[UC-10 Responder Quiz]
    Student --> UC11[UC-11 Responder Encuesta]
    Student --> UC12[UC-12 Consultar Historial]

    UC01 & UC02 & UC05 & UC07 --> UC00[UC-00 Iniciar Sesión]
```

---

## UC-00: Iniciar Sesión

| Campo | Descripción |
|-------|-------------|
| **Actor** | Todos |
| **Precondición** | Usuario registrado y activo |
| **Flujo principal** | 1. Usuario ingresa correo y contraseña → 2. Sistema valida credenciales → 3. Emite JWT → 4. Redirige según rol |
| **Flujo alternativo** | 2a. Credenciales inválidas → mensaje de error |
| **Postcondición** | Sesión activa con token válido |

## UC-01: Gestionar Usuarios (Root)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Administrador Root |
| **Precondición** | Sesión root activa |
| **Flujo principal** | CRUD de usuarios, asignación de roles, bloqueo/desbloqueo |
| **Postcondición** | Usuarios actualizados en BD |

## UC-02: Gestionar Estructura Académica (Root)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Administrador Root |
| **Flujo principal** | Crear carrera → asignaturas → secciones → inscribir estudiantes y asignar docentes |

## UC-03: Ver Estadísticas Globales (Root)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Administrador Root |
| **Flujo principal** | Dashboard con totales: usuarios, clases, asistencia promedio, quiz completados |

## UC-04: Recuperar Contraseña (Root)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Administrador Root |
| **Flujo principal** | Selecciona usuario → genera contraseña temporal → notifica al usuario |

## UC-05: Gestionar Clases (Docente)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Docente |
| **Precondición** | Sección asignada al docente |
| **Flujo principal** | Crear clase → configurar expiración → abrir/cerrar |
| **Reglas** | Solo secciones propias |

## UC-06: Generar QR/Código de Asistencia (Docente)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Docente |
| **Flujo principal** | Sistema genera QR único + código manual al crear/abrir clase |
| **Flujo alternativo** | Regenerar código si comprometido |

## UC-07: Gestionar Quiz (Docente)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Docente |
| **Flujo principal** | Crear quiz (1-10 preguntas) → configurar intentos → abrir → cerrar → ver puntajes |

## UC-08: Ver Resultados (Docente/Root)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Docente, Root |
| **Flujo principal** | Ver asistencia, puntajes quiz, resultados encuestas anónimas |

## UC-09: Registrar Asistencia (Estudiante)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Estudiante |
| **Precondición** | Clase abierta, QR/código válido, no registrado previamente |
| **Flujo principal** | Escanear QR o ingresar código → validar → confirmar asistencia |
| **Flujos alternativos** | QR expirado / ya registrado / no inscrito en sección |

## UC-10: Responder Quiz (Estudiante)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Estudiante |
| **Precondición** | Quiz abierto, intentos disponibles |
| **Flujo principal** | Responder preguntas → enviar → recibir puntaje |

## UC-11: Responder Encuesta (Estudiante)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Estudiante |
| **Flujo principal** | Responder preguntas opcionales de forma anónima |

## UC-12: Consultar Historial (Estudiante)

| Campo | Descripción |
|-------|-------------|
| **Actor** | Estudiante |
| **Flujo principal** | Ver asistencias y puntajes de quiz propios |
