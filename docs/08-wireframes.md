# EduQR — Wireframes

## Navegación por Rol

```
┌─────────────────────────────────────────────────────────┐
│  ROOT          │  TEACHER        │  STUDENT             │
├────────────────┼─────────────────┼──────────────────────┤
│  Dashboard     │  Mis Secciones  │  Inicio              │
│  Usuarios      │  Clases         │  Escanear QR         │
│  Carreras      │  Quiz           │  Código Manual       │
│  Asignaturas   │  Encuestas      │  Mis Asignaturas     │
│  Secciones     │  Resultados     │  Historial Asist.    │
│  Estadísticas  │                 │  Historial Quiz      │
└────────────────┴─────────────────┴──────────────────────┘
```

## WF-01: Login

```
┌──────────────────────────────────┐
│         🎓 EduQR                 │
│                                  │
│  ┌────────────────────────────┐  │
│  │ Correo institucional       │  │
│  └────────────────────────────┘  │
│  ┌────────────────────────────┐  │
│  │ Contraseña            [👁]  │  │
│  └────────────────────────────┘  │
│                                  │
│  ┌────────────────────────────┐  │
│  │      INICIAR SESIÓN        │  │
│  └────────────────────────────┘  │
│                                  │
│  Contacta al administrador       │
│  para recuperar contraseña       │
└──────────────────────────────────┘
```

## WF-02: Dashboard Docente — Clase Activa

```
┌──────────────────────────────────────────────────────────┐
│ ☰  EduQR — Programación Web — Sección A                  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  Clase: Introducción a React          [CERRAR CLASE]     │
│  Estado: ● ABIERTA    Expira: 14:30 (15 min)           │
│                                                          │
│  ┌─────────────────┐  ┌─────────────────────────────┐  │
│  │                 │  │  Código Manual: ABC123      │  │
│  │    [QR CODE]    │  │                             │  │
│  │                 │  │  Asistentes: 28/35          │  │
│  │                 │  │  [VER LISTA]                │  │
│  └─────────────────┘  └─────────────────────────────┘  │
│                                                          │
│  [QUIZ]  [ENCUESTA]  [RESULTADOS]                        │
└──────────────────────────────────────────────────────────┘
```

## WF-03: Estudiante — Escanear QR

```
┌──────────────────────────────────┐
│  ←  Registrar Asistencia         │
├──────────────────────────────────┤
│                                  │
│  ┌────────────────────────────┐  │
│  │                            │  │
│  │     ÁREA DE CÁMARA         │  │
│  │     (mobile_scanner)       │  │
│  │                            │  │
│  └────────────────────────────┘  │
│                                  │
│  ─────── o ingresa código ────── │
│                                  │
│  ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐  │
│  │  │ │  │ │  │ │  │ │  │ │  │  │
│  └──┘ └──┘ └──┘ └──┘ └──┘ └──┘  │
│                                  │
│  ┌────────────────────────────┐  │
│  │      REGISTRAR             │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

## WF-04: Root — Gestión Usuarios

```
┌──────────────────────────────────────────────────────────┐
│  Usuarios                              [+ NUEVO USUARIO] │
├──────────┬───────────┬────────┬────────┬────────────────┤
│  Nombre  │  Email    │  Rol   │ Estado │  Acciones      │
├──────────┼───────────┼────────┼────────┼────────────────┤
│  Juan P. │ juan@...  │ teacher│ Activo │ ✏️ 🔒 🗑️        │
│  Ana M.  │ ana@...   │ student│ Activo │ ✏️ 🔒 🗑️        │
└──────────┴───────────┴────────┴────────┴────────────────┘
```

## WF-05: Quiz — Estudiante

```
┌──────────────────────────────────┐
│  Quiz: Clase 12 — React Hooks    │
│  Pregunta 3 de 5                 │
├──────────────────────────────────┤
│                                  │
│  ¿Cuál hook se usa para estado   │
│  en componentes funcionales?     │
│                                  │
│  ○ useEffect                     │
│  ● useState                      │
│  ○ useContext                    │
│  ○ useReducer                    │
│                                  │
│  [← Anterior]      [Siguiente →] │
│                                  │
│  ┌────────────────────────────┐  │
│  │      ENVIAR QUIZ           │  │
│  └────────────────────────────┘  │
└──────────────────────────────────┘
```

## Breakpoints Responsive

| Vista | Móvil | Tablet | Desktop |
|-------|-------|--------|---------|
| Navegación | Bottom Nav | Rail | Sidebar |
| Tablas | Cards apiladas | Tabla scroll | Tabla completa |
| QR Display | Pantalla completa | Panel central | Split view |
| Formularios | 1 columna | 1 columna | 2 columnas |
