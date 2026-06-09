# EduQR — Arquitectura Flutter

## Estructura Clean Architecture

```
lib/
├── main.dart                    # Entry point + ProviderScope
├── app.dart                     # MaterialApp + routing
├── core/                        # Infraestructura compartida
│   ├── config/                  # API URL, constantes
│   ├── theme/                   # M3 ThemeData
│   ├── router/                  # GoRouter + guards por rol
│   ├── network/                 # Dio client + interceptors JWT
│   ├── errors/                  # Failures + exceptions
│   └── utils/                   # Validators, formatters
├── features/                    # Módulos por funcionalidad
│   ├── auth/
│   │   ├── data/
│   │   │   ├── datasources/
│   │   │   ├── models/
│   │   │   └── repositories/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   ├── repositories/
│   │   │   └── usecases/
│   │   └── presentation/
│   │       ├── providers/
│   │       ├── pages/
│   │       └── widgets/
│   ├── attendance/
│   ├── classes/
│   ├── quiz/
│   ├── survey/
│   ├── academic/                # careers, subjects, sections
│   ├── users/                   # root user management
│   └── dashboard/
└── shared/
    └── widgets/                 # Componentes reutilizables
```

## Capas y Responsabilidades

| Capa | Responsabilidad | Depende de |
|------|-----------------|------------|
| **Presentation** | UI, Riverpod providers, estado visual | Domain |
| **Domain** | Entities, use cases, contratos repository | Nada (puro Dart) |
| **Data** | API calls, JSON parsing, implementación repository | Domain, Core |

## Riverpod — Patrón de Providers

```dart
// Provider de infraestructura
final dioProvider = Provider<Dio>((ref) => ...);

// Provider de repositorio
final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepositoryImpl(ref.watch(dioProvider));
});

// Provider de caso de uso
final loginUseCaseProvider = Provider<LoginUseCase>((ref) {
  return LoginUseCase(ref.watch(authRepositoryProvider));
});

// StateNotifier / AsyncNotifier para estado UI
final authStateProvider = StateNotifierProvider<AuthNotifier, AuthState>(...);
```

## Routing con GoRouter

- Redirect basado en `authStateProvider`
- Rutas protegidas por rol: `/admin/*`, `/teacher/*`, `/student/*`
- Deep linking para QR: `/attendance?token=xxx`

## Responsive Strategy

```dart
class ResponsiveLayout extends StatelessWidget {
  // < 600: MobileLayout (BottomNavigationBar)
  // 600-1024: TabletLayout (NavigationRail)
  // > 1024: DesktopLayout (NavigationDrawer)
}
```

## Paquetes Flutter

| Paquete | Uso |
|---------|-----|
| flutter_riverpod | State management |
| go_router | Navegación declarativa |
| dio | HTTP client |
| flutter_secure_storage | Almacenar JWT |
| mobile_scanner | Escanear QR (móvil) |
| qr_flutter | Generar QR (docente) |
| freezed + json_serializable | Modelos inmutables |
| intl | Formato fechas |

## Justificación Riverpod

1. **Sin BuildContext:** Los use cases y repositorios se inyectan sin depender del árbol de widgets
2. **AsyncValue:** Manejo nativo de loading/error/data para llamadas API
3. **Override en tests:** Fácil mock de dependencias
4. **Code generation opcional:** `@riverpod` reduce boilerplate
