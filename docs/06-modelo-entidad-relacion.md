# EduQR — Modelo Entidad-Relación

## Diagrama ER

```mermaid
erDiagram
    USERS ||--o{ SECTION_TEACHERS : teaches
    USERS ||--o{ SECTION_STUDENTS : enrolls
    USERS ||--o{ ATTENDANCE : registers
    USERS ||--o{ QUIZ_ATTEMPTS : attempts

    CAREERS ||--o{ SUBJECTS : contains
    SUBJECTS ||--o{ SECTIONS : has
    SECTIONS ||--o{ CLASSES : schedules
    SECTIONS ||--o{ SECTION_STUDENTS : enrolls
    SECTIONS ||--o{ SECTION_TEACHERS : assigns

    CLASSES ||--o| ATTENDANCE_CODES : generates
    CLASSES ||--o{ ATTENDANCE : records
    CLASSES ||--o| QUIZZES : has
    CLASSES ||--o| SURVEYS : has

    QUIZZES ||--o{ QUIZ_QUESTIONS : contains
    QUIZ_QUESTIONS ||--o{ QUIZ_OPTIONS : has
    QUIZZES ||--o{ QUIZ_ATTEMPTS : receives
    QUIZ_ATTEMPTS ||--o{ QUIZ_ANSWERS : contains

    SURVEYS ||--o{ SURVEY_QUESTIONS : contains
    SURVEYS ||--o{ SURVEY_RESPONSES : collects
    SURVEY_QUESTIONS ||--o{ SURVEY_RESPONSES : answers

    USERS {
        uuid id PK
        string email UK
        string password_hash
        string first_name
        string last_name
        enum role
        boolean is_active
        timestamp created_at
    }

    CAREERS {
        uuid id PK
        string name
        string code UK
        boolean is_active
    }

    SUBJECTS {
        uuid id PK
        uuid career_id FK
        string name
        string code UK
    }

    SECTIONS {
        uuid id PK
        uuid subject_id FK
        string name
        string semester
    }

    CLASSES {
        uuid id PK
        uuid section_id FK
        uuid teacher_id FK
        string title
        enum status
        timestamp scheduled_at
        timestamp closed_at
    }

    ATTENDANCE_CODES {
        uuid id PK
        uuid class_id FK UK
        string qr_token UK
        string manual_code UK
        timestamp expires_at
    }

    ATTENDANCE {
        uuid id PK
        uuid class_id FK
        uuid student_id FK
        timestamp registered_at
    }

    QUIZZES {
        uuid id PK
        uuid class_id FK UK
        enum status
        int max_attempts
    }

    QUIZ_QUESTIONS {
        uuid id PK
        uuid quiz_id FK
        string text
        int order_index
    }

    QUIZ_OPTIONS {
        uuid id PK
        uuid question_id FK
        string text
        boolean is_correct
    }

    QUIZ_ATTEMPTS {
        uuid id PK
        uuid quiz_id FK
        uuid student_id FK
        decimal score
        int attempt_number
    }

    SURVEYS {
        uuid id PK
        uuid class_id FK UK
        boolean is_active
    }

    SURVEY_QUESTIONS {
        uuid id PK
        uuid survey_id FK
        string text
        enum question_type
        int order_index
    }

    SURVEY_RESPONSES {
        uuid id PK
        uuid survey_id FK
        uuid question_id FK
        string answer
        timestamp responded_at
    }
```

## Cardinalidades Clave

| Relación | Cardinalidad | Restricción |
|----------|--------------|-------------|
| Carrera → Asignatura | 1:N | Una asignatura pertenece a una carrera |
| Asignatura → Sección | 1:N | Múltiples secciones por asignatura |
| Sección → Estudiante | N:M | Tabla `section_students` |
| Sección → Docente | N:M | Tabla `section_teachers` |
| Clase → Código Asistencia | 1:1 | Un QR/código por clase |
| Clase → Asistencia | 1:N | UNIQUE(class_id, student_id) |
| Clase → Quiz | 1:1 | Un quiz por clase |
| Clase → Encuesta | 1:1 | Una encuesta por clase |
| Encuesta → Respuesta | 1:N | Sin student_id (anónimo) |
