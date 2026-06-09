# EduQR — Diseño UX/UI

## Identidad Visual

### Paleta de Colores (Material Design 3)

| Token | Hex | Uso |
|-------|-----|-----|
| Primary | `#1565C0` | Acciones principales, AppBar |
| On Primary | `#FFFFFF` | Texto sobre primary |
| Secondary | `#00838F` | Acentos, chips |
| Tertiary | `#6A1B9A` | Quiz, evaluaciones |
| Error | `#C62828` | Errores, alertas |
| Surface | `#FAFAFA` | Fondo claro |
| Surface Dark | `#121212` | Fondo oscuro |
| Success | `#2E7D32` | Asistencia confirmada |

### Tipografía

- **Display:** Roboto / sistema
- **Body:** Roboto 14-16px
- **Labels:** Roboto Medium 12px

### Iconografía

Material Symbols Outlined — consistente en todas las plataformas.

## Principios UX

1. **Claridad en acciones críticas:** Registrar asistencia debe ser ≤ 3 taps
2. **Feedback inmediato:** Snackbars y estados de carga en cada acción
3. **Jerarquía por rol:** Solo mostrar funciones permitidas (RBAC en UI)
4. **Anonimato visible:** Encuestas muestran badge "Anónimo" prominente
5. **Estados de clase claros:** Chips de color: Verde=Abierta, Gris=Cerrada, Rojo=Expirada

## Componentes Clave

### AttendanceSuccessCard
Animación de check verde + mensaje "Asistencia registrada" + hora.

### QRDisplayWidget
QR centrado con timer countdown si hay expiración.

### RoleBasedScaffold
Layout adaptativo: `NavigationBar` (móvil) / `NavigationRail` (tablet) / `NavigationDrawer` (desktop).

### StatCard
KPI con icono, valor grande y subtítulo — usado en dashboards.

### AnonymousSurveyBanner
Banner informativo: "Tus respuestas son completamente anónimas".

## Flujos UX Prioritarios

### Flujo 1: Asistencia (Estudiante) — < 10 segundos
Login → Tab "Escanear" → QR automático → Confirmación

### Flujo 2: Abrir Clase (Docente) — < 30 segundos
Secciones → Crear Clase → QR visible inmediatamente

### Flujo 3: Quiz (Estudiante)
Notificación badge → Responder → Ver puntaje instantáneo

## Accesibilidad

- Contraste mínimo 4.5:1 en texto
- Tamaño táctil mínimo 48x48 dp
- Soporte `Semantics` en Flutter para screen readers
- Modo oscuro automático según sistema

## Tema Flutter

```dart
// lib/core/theme/app_theme.dart
ColorScheme.fromSeed(seedColor: Color(0xFF1565C0))
useMaterial3: true
```
