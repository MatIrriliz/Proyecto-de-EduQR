# EduQR — Estructura de Carpetas del Proyecto

```
eduqr/
├── README.md                           # Overview del proyecto
├── docs/                               # Documentación completa
│   ├── 01-requerimientos-funcionales.md
│   ├── 02-requerimientos-no-funcionales.md
│   ├── 03-casos-de-uso.md
│   ├── 04-historias-de-usuario.md
│   ├── 05-diagrama-arquitectura.md
│   ├── 06-modelo-entidad-relacion.md
│   ├── 07-diseno-base-datos.md
│   ├── 08-wireframes.md
│   ├── 09-diseno-ux-ui.md
│   ├── 10-arquitectura-flutter.md
│   ├── 11-arquitectura-backend.md
│   ├── 12-estructura-carpetas.md
│   ├── 13-diseno-apis-rest.md
│   ├── 16-guia-instalacion-local.md
│   ├── 17-guia-despliegue-produccion.md
│   └── 18-recomendaciones-escalabilidad.md
├── backend/                            # API Node.js + Express
│   ├── database/
│   │   ├── schema.sql
│   │   └── seed.sql
│   ├── src/
│   │   ├── index.js
│   │   ├── app.js
│   │   ├── config/
│   │   ├── shared/
│   │   └── modules/
│   ├── package.json
│   └── .env.example
└── frontend/                           # App Flutter
    ├── lib/
    │   ├── main.dart
    │   ├── app.dart
    │   ├── core/
    │   ├── features/
    │   └── shared/
    ├── pubspec.yaml
    ├── analysis_options.yaml
    └── web/
        └── index.html
```

## Convenciones de Nomenclatura

| Contexto | Convención | Ejemplo |
|----------|------------|---------|
| Backend archivos | kebab-case o dot.notation | `auth.service.js` |
| Backend clases | PascalCase | `AppError` |
| Flutter archivos | snake_case | `login_page.dart` |
| Flutter clases | PascalCase | `LoginPage` |
| BD tablas | snake_case plural | `section_students` |
| API endpoints | kebab-case plural | `/api/v1/quiz-attempts` |
| Variables entorno | SCREAMING_SNAKE | `JWT_SECRET` |
