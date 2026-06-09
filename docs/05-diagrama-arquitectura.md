# EduQR — Diagrama de Arquitectura

## Arquitectura General (C4 — Nivel 1)

```mermaid
graph TB
    subgraph clients [Clientes]
        Web[Flutter Web]
        Android[Flutter Android]
        iOS[Flutter iOS]
    end

    subgraph api [Backend API]
        Express[Express.js REST API]
        AuthMW[JWT + RBAC Middleware]
        Modules[Módulos de Dominio]
    end

    subgraph data [Persistencia]
        PG[(PostgreSQL)]
    end

    Web & Android & iOS -->|HTTPS/JSON| Express
    Express --> AuthMW --> Modules --> PG
```

## Arquitectura Backend (Modular)

```mermaid
graph LR
    subgraph presentation [Capa Presentación]
        Routes[Routes]
        Controllers[Controllers]
        Middleware[Middleware]
    end

    subgraph application [Capa Aplicación]
        Services[Services]
        Validators[Validators]
    end

    subgraph domain [Capa Dominio]
        Entities[Entities]
        Repositories[Repository Interfaces]
    end

    subgraph infrastructure [Capa Infraestructura]
        RepoImpl[Repository Implementations]
        DB[PostgreSQL Pool]
        Logger[Winston Logger]
    end

    Routes --> Controllers --> Services --> Repositories
    Repositories -.-> RepoImpl --> DB
    Middleware --> Controllers
    Services --> Logger
```

## Arquitectura Flutter (Clean Architecture)

```mermaid
graph TB
    subgraph presentation_flutter [Presentation]
        Pages[Pages/Screens]
        Widgets[Widgets]
        Providers[Riverpod Providers]
    end

    subgraph domain_flutter [Domain]
        EntitiesF[Entities]
        UseCases[Use Cases]
        RepoAbstract[Repository Abstract]
    end

    subgraph data_flutter [Data]
        RepoImplF[Repository Impl]
        DataSources[Remote Data Sources]
        Models[DTO Models]
    end

    Pages --> Providers --> UseCases --> RepoAbstract
    RepoAbstract -.-> RepoImplF --> DataSources
    DataSources -->|HTTP| API[REST API]
```

## Flujo de Registro de Asistencia

```mermaid
sequenceDiagram
    participant S as Estudiante
    participant F as Flutter App
    participant A as API Express
    participant D as PostgreSQL

    S->>F: Escanea QR / ingresa código
    F->>A: POST /attendance/register
    A->>A: Validar JWT + rol student
    A->>D: Buscar clase por token/código
    A->>A: Validar expiración y estado
    A->>D: Verificar inscripción en sección
    A->>D: Verificar no duplicado
    A->>D: INSERT attendance
    D-->>A: OK
    A-->>F: 201 Created
    F-->>S: Confirmación visual
```

## Decisiones Técnicas

| Decisión | Opción Elegida | Justificación |
|----------|----------------|---------------|
| Frontend multiplataforma | Flutter | Un solo codebase para Web/Android/iOS |
| State management | Riverpod | Type-safe, async nativo, bajo boilerplate |
| Backend framework | Express.js | Ecosistema maduro, modular, rápido de desarrollar |
| Base de datos | PostgreSQL | ACID, relaciones complejas, JSONB para flexibilidad |
| Autenticación | JWT + Refresh | Stateless, escalable horizontalmente |
| Hash contraseñas | bcrypt (12 rounds) | Estándar industria, resistente a rainbow tables |
| ORM/Query | pg (driver nativo) | Control SQL, sin overhead de ORM pesado |
| Validación API | express-validator | Integración nativa con Express |
| Logs | Winston | Niveles, transports, formato JSON |
