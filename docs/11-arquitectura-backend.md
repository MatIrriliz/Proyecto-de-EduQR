# EduQR — Arquitectura Backend Node.js

## Estructura Modular

```
backend/
├── src/
│   ├── index.js                 # Bootstrap servidor
│   ├── app.js                   # Express app + middleware global
│   ├── config/
│   │   ├── database.js          # Pool PostgreSQL
│   │   ├── env.js               # Validación variables entorno
│   │   └── logger.js            # Winston config
│   ├── shared/
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   ├── rbac.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   └── validate.middleware.js
│   │   ├── utils/
│   │   │   ├── apiResponse.js
│   │   │   ├── generateCode.js
│   │   │   └── pagination.js
│   │   └── errors/
│   │       └── AppError.js
│   └── modules/
│       ├── auth/
│       ├── users/
│       ├── academic/
│       ├── classes/
│       ├── attendance/
│       ├── quiz/
│       ├── survey/
│       └── stats/
├── database/
│   ├── schema.sql
│   └── seed.sql
├── package.json
└── .env.example
```

## Patrón por Módulo

Cada módulo sigue:

```
module/
├── module.routes.js      # Define rutas Express
├── module.controller.js  # HTTP request/response
├── module.service.js     # Lógica de negocio
├── module.repository.js  # Queries SQL
└── module.validator.js   # express-validator rules
```

## Flujo de Request

```
Request → auth.middleware → rbac.middleware → validator → controller → service → repository → PostgreSQL
                                                                                              ↓
Response ← error.middleware ← controller ← service ← repository ←────────────────────────────┘
```

## Principios SOLID Aplicados

| Principio | Implementación |
|-----------|----------------|
| **S** — Single Responsibility | Controller solo HTTP; Service solo lógica; Repository solo SQL |
| **O** — Open/Closed | Nuevos módulos sin modificar existentes |
| **L** — Liskov | Repositories intercambiables (test con mocks) |
| **I** — Interface Segregation | Middleware específico por concern |
| **D** — Dependency Inversion | Services reciben repositories como dependencia |

## Seguridad

- JWT access (15m) + refresh (7d) en tabla `refresh_tokens`
- bcrypt 12 rounds
- Helmet, CORS, rate-limit
- SQL parametrizado (prevención injection)
- Validación dominio email institucional

## Respuesta API Estándar

```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": { },
  "meta": { "page": 1, "total": 100 }
}
```

```json
{
  "success": false,
  "message": "Error de validación",
  "errors": [{ "field": "email", "message": "Email inválido" }]
}
```
