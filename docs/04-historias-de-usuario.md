# EduQR — Historias de Usuario

## Épica 1: Autenticación

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-001 | Como **usuario**, quiero iniciar sesión con mi correo institucional para acceder al sistema | Login exitoso redirige por rol; error claro si credenciales inválidas | Alta |
| HU-002 | Como **root**, quiero restablecer la contraseña de un usuario para ayudarle a recuperar acceso | Contraseña temporal generada; usuario puede cambiarla | Alta |

## Épica 2: Administración (Root)

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-010 | Como **root**, quiero crear usuarios docentes y estudiantes para poblar el sistema | Formulario con validación; rol asignado | Alta |
| HU-011 | Como **root**, quiero bloquear usuarios para impedir acceso indebido | Usuario bloqueado no puede login | Alta |
| HU-012 | Como **root**, quiero administrar carreras, asignaturas y secciones para estructurar la oferta académica | CRUD completo con relaciones | Alta |
| HU-013 | Como **root**, quiero inscribir estudiantes en secciones para que accedan a sus clases | Solo estudiantes en secciones correctas | Alta |
| HU-014 | Como **root**, quiero ver estadísticas globales para monitorear el uso del sistema | Dashboard con KPIs | Media |

## Épica 3: Clases y Asistencia (Docente)

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-020 | Como **docente**, quiero crear una clase para registrar asistencia de esa sesión | Clase vinculada a sección propia | Alta |
| HU-021 | Como **docente**, quiero ver un QR único para que los estudiantes escaneen | QR renderizado en pantalla | Alta |
| HU-022 | Como **docente**, quiero un código manual alternativo para estudiantes sin cámara | Código de 6 caracteres visible | Alta |
| HU-023 | Como **docente**, quiero configurar expiración del QR para controlar la ventana de registro | Timer visible; rechazo post-expiración | Alta |
| HU-024 | Como **docente**, quiero cerrar una clase para finalizar el registro de asistencia | No se aceptan más registros | Alta |
| HU-025 | Como **docente**, quiero ver quién asistió a mi clase | Lista con nombre y hora de registro | Alta |

## Épica 4: Asistencia (Estudiante)

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-030 | Como **estudiante**, quiero escanear un QR para registrar mi asistencia rápidamente | Confirmación visual en < 2 segundos | Alta |
| HU-031 | Como **estudiante**, quiero ingresar un código manual si no puedo escanear | Mismo resultado que QR | Alta |
| HU-032 | Como **estudiante**, quiero ver mi historial de asistencia para hacer seguimiento | Lista filtrable por asignatura | Alta |
| HU-033 | Como **estudiante**, no quiero poder registrar asistencia dos veces en la misma clase | Mensaje "Ya registraste asistencia" | Alta |

## Épica 5: Quiz

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-040 | Como **docente**, quiero crear un quiz de selección múltiple para evaluar comprensión | 1-10 preguntas; 2-5 opciones cada una | Alta |
| HU-041 | Como **docente**, quiero configurar intentos permitidos para flexibilizar la evaluación | Default 1; configurable 1-5 | Alta |
| HU-042 | Como **docente**, quiero abrir y cerrar el quiz para controlar disponibilidad | Estados: draft, open, closed | Alta |
| HU-043 | Como **docente**, quiero ver puntajes de mis estudiantes para identificar brechas | Tabla con nombre, puntaje, intento | Alta |
| HU-044 | Como **estudiante**, quiero responder el quiz obligatorio para demostrar comprensión | Puntaje calculado al enviar | Alta |
| HU-045 | Como **estudiante**, quiero ver mis puntajes históricos para autoevaluarme | Historial por clase | Alta |

## Épica 6: Encuestas

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-050 | Como **estudiante**, quiero responder una encuesta anónima opcional para dar feedback | Sin identificación en respuestas | Alta |
| HU-051 | Como **docente**, quiero ver resultados agregados de encuestas sin identidad de estudiantes | Porcentajes y promedios | Alta |
| HU-052 | Como **root**, quiero ver resultados de encuestas globalmente para análisis institucional | Filtros por docente/sección | Media |

## Épica 7: Experiencia Multiplataforma

| ID | Historia | Criterios de Aceptación | Prioridad |
|----|----------|-------------------------|-----------|
| HU-060 | Como **usuario móvil**, quiero una interfaz optimizada para touch | Navegación bottom bar en móvil | Alta |
| HU-061 | Como **usuario web**, quiero una interfaz adaptada a pantalla grande | Sidebar en desktop | Alta |
| HU-062 | Como **estudiante Android/iOS**, quiero usar la cámara para escanear QR | Integración mobile_scanner | Alta |
