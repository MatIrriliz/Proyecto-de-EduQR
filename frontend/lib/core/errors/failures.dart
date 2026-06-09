/// Clases de error del dominio.
/// Representan fallos de negocio y red de forma tipada.
import 'package:equatable/equatable.dart';

/// Error base de la capa de dominio.
abstract class Failure extends Equatable {
  const Failure(this.message);
  final String message;

  @override
  List<Object?> get props => [message];
}

/// Error de red o servidor.
class ServerFailure extends Failure {
  const ServerFailure(super.message);
}

/// Error de autenticación.
class AuthFailure extends Failure {
  const AuthFailure(super.message);
}

/// Error de validación de formulario.
class ValidationFailure extends Failure {
  const ValidationFailure(super.message, {this.fieldErrors});
  final Map<String, String>? fieldErrors;

  @override
  List<Object?> get props => [message, fieldErrors];
}
