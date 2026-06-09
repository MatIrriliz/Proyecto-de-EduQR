# EduQR — Recomendaciones de Escalabilidad Futura

## Fase 1: Optimización Actual (0–5.000 usuarios)

| Área | Recomendación |
|------|---------------|
| **BD** | Connection pooling (ya implementado), índices en campos de búsqueda |
| **API** | PM2 cluster mode (multi-proceso Node.js) |
| **Cache** | Redis para tokens JWT blacklist y sesiones |
| **CDN** | Servir Flutter Web desde CDN con cache |

## Fase 2: Crecimiento (5.000–50.000 usuarios)

| Área | Recomendación |
|------|---------------|
| **BD** | Read replicas PostgreSQL para reportes |
| **API** | Kubernetes con auto-scaling horizontal |
| **Queue** | Bull/BullMQ para procesamiento asíncrono (notificaciones, reportes) |
| **WebSockets** | Socket.io para actualización en tiempo real de asistencia |
| **Storage** | S3/MinIO para exportación de reportes PDF/Excel |

## Fase 3: Escala Institucional (50.000+ usuarios)

| Área | Recomendación |
|------|---------------|
| **Arquitectura** | Migrar a microservicios: Auth, Academic, Attendance, Quiz |
| **BD** | Particionamiento de tablas `attendance` y `quiz_attempts` por semestre |
| **Event Sourcing** | Registro de eventos de asistencia para auditoría |
| **SSO** | Integración SAML/OAuth2 con sistema académico universitario |
| **Multi-tenant** | Soporte múltiples universidades con schema por tenant |
| **Observabilidad** | OpenTelemetry + Prometheus + Grafana |

## Mejoras Funcionales Futuras

1. **Notificaciones push** — Firebase Cloud Messaging para quiz obligatorios
2. **Modo offline** — Registro de asistencia con sincronización posterior
3. **Integración LMS** — Moodle/Canvas API para sincronizar notas
4. **Biometría** — Verificación facial opcional anti-fraude
5. **Analytics ML** — Predicción de deserción basada en asistencia
6. **Exportación** — Reportes PDF/Excel programados
7. **API GraphQL** — Alternativa para consultas complejas del dashboard
8. **PWA** — Instalable en escritorio sin app store

## Decisiones de Arquitectura que Facilitan Escala

| Decisión Actual | Beneficio Futuro |
|-----------------|------------------|
| API stateless (JWT) | Escalado horizontal sin sticky sessions |
| Módulos independientes | Extraer a microservicios sin reescritura |
| Clean Architecture Flutter | Cambiar backend sin tocar UI |
| PostgreSQL relacional | ACID + JSONB para flexibilidad |
| Riverpod | Testing y mantenimiento a escala |

## Métricas a Monitorear

- Latencia P95 de `/attendance/register` (objetivo: < 300ms)
- Tasa de error 5xx (objetivo: < 0.1%)
- Conexiones activas al pool PostgreSQL
- Tiempo de respuesta de queries lentas (> 200ms)
- Uso de memoria Node.js por instancia
