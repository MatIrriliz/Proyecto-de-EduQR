/// Validadores de formularios reutilizables.
import '../config/app_config.dart';

class Validators {
  Validators._();

  /// Valida correo institucional con dominio configurado.
  static String? email(String? value) {
    if (value == null || value.isEmpty) return 'El correo es requerido';
    final emailRegex = RegExp(r'^[\w.-]+@[\w.-]+\.\w+$');
    if (!emailRegex.hasMatch(value)) return 'Formato de correo inválido';
    if (!value.endsWith('@${AppConfig.institutionalDomain}')) {
      return 'Debe usar correo @${AppConfig.institutionalDomain}';
    }
    return null;
  }

  /// Valida contraseña mínima.
  static String? password(String? value) {
    if (value == null || value.isEmpty) return 'La contraseña es requerida';
    if (value.length < 8) return 'Mínimo 8 caracteres';
    return null;
  }

  /// Valida campo requerido genérico.
  static String? required(String? value, {String field = 'Este campo'}) {
    if (value == null || value.trim().isEmpty) return '$field es requerido';
    return null;
  }
}
