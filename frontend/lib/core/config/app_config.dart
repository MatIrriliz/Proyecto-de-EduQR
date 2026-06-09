/// Configuración global de la aplicación.
/// Centraliza URLs y constantes del entorno.
class AppConfig {
  AppConfig._();

  /// URL base de la API REST.
  /// En producción, configurar vía --dart-define=API_URL=...
  static const String apiBaseUrl = String.fromEnvironment(
    'API_URL',
    defaultValue: 'http://localhost:3000/api/v1',
  );

  /// Dominio de correo institucional permitido.
  static const String institutionalDomain = 'utem.cl';

  /// Breakpoints responsive (px).
  static const double mobileBreakpoint = 600;
  static const double tabletBreakpoint = 1024;
}
