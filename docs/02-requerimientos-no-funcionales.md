# EduQR — Requerimientos No Funcionales

## 1. Arquitectura y Diseño

| ID | Requerimiento | Criterio de Aceptación |
|----|---------------|------------------------|
| RNF-01 | Arquitectura escalable | Separación frontend/backend/BD; stateless API |
| RNF-02 | Arquitectura modular | Módulos independientes por dominio |
| RNF-03 | Clean Architecture | Capas: presentación, dominio, datos |
| RNF-04 | Principios SOLID | Responsabilidad única, inversión de dependencias |
| RNF-05 | Código único Flutter | Web, Android e iOS desde un solo codebase |

## 2. Interfaz de Usuario

| ID | Requerimiento | Criterio de Aceptación |
|----|---------------|------------------------|
| RNF-06 | Material Design 3 | Componentes M3, color scheme dinámico |
| RNF-07 | Responsive Design | Breakpoints: móvil (<600px), tablet (600-1024), desktop (>1024) |
| RNF-08 | Optimización móvil | Touch targets ≥ 48dp, navegación adaptativa |
| RNF-09 | Accesibilidad | Contraste WCAG AA, labels semánticos |

## 3. Seguridad

| ID | Requerimiento | Criterio de Aceptación |
|----|---------------|------------------------|
| RNF-10 | Autenticación JWT | Access token 15min, refresh token 7 días |
| RNF-11 | RBAC | Middleware de autorización por rol y recurso |
| RNF-12 | Contraseñas bcrypt | Salt rounds ≥ 12 |
| RNF-13 | Validación de entrada | Sanitización y validación en cliente y servidor |
| RNF-14 | HTTPS en producción | TLS 1.2+ obligatorio |
| RNF-15 | Rate limiting | 100 req/min por IP en endpoints públicos |
| RNF-16 | CORS configurado | Solo orígenes permitidos en producción |
| RNF-17 | Helmet.js | Headers de seguridad HTTP |

## 4. Rendimiento

| ID | Requerimiento | Criterio de Aceptación |
|----|---------------|------------------------|
| RNF-18 | Tiempo de respuesta API | < 200ms para operaciones CRUD |
| RNF-19 | Registro asistencia | < 500ms incluyendo validaciones |
| RNF-20 | Paginación | Listados > 20 items paginados |
| RNF-21 | Índices BD | Índices en FK y campos de búsqueda frecuente |

## 5. Disponibilidad y Mantenibilidad

| ID | Requerimiento | Criterio de Aceptación |
|----|---------------|------------------------|
| RNF-22 | Logs centralizados | Winston con niveles error/warn/info |
| RNF-23 | Manejo de errores | Respuestas JSON estandarizadas |
| RNF-24 | Variables de entorno | Configuración externa vía `.env` |
| RNF-25 | Migraciones BD | Scripts versionados y reproducibles |
| RNF-26 | Documentación API | OpenAPI/Swagger o documento REST |

## 6. Compatibilidad

| ID | Requerimiento | Criterio de Aceptación |
|----|---------------|------------------------|
| RNF-27 | Navegadores web | Chrome 90+, Firefox 90+, Safari 14+, Edge 90+ |
| RNF-28 | Android | API 21+ (Android 5.0) |
| RNF-29 | iOS | iOS 12+ |
| RNF-30 | PostgreSQL | Versión 14+ |

## 7. Gestión de Estado (Flutter)

**Decisión: Riverpod**

| Criterio | Riverpod | Provider | Bloc |
|----------|----------|----------|------|
| Compile-time safety | ✅ | ❌ | ✅ |
| Boilerplate | Bajo | Bajo | Alto |
| Async/stream | Excelente (AsyncValue) | Bueno | Excelente |
| Testing | Excelente | Bueno | Excelente |
| Clean Architecture | Ideal con providers por capa | Aceptable | Ideal |
| Curva aprendizaje | Media | Baja | Alta |

**Justificación:** Riverpod ofrece seguridad en tiempo de compilación sin el boilerplate de Bloc, integración nativa con `AsyncValue` para operaciones de red, y desacoplamiento del `BuildContext` — ideal para Clean Architecture con repositorios inyectados.
