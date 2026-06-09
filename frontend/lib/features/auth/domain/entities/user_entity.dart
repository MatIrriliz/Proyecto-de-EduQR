/// Entidad de usuario del dominio.
/// Representa un usuario autenticado sin dependencias de infraestructura.
import 'package:equatable/equatable.dart';

enum UserRole { root, teacher, student }

class UserEntity extends Equatable {
  const UserEntity({
    required this.id,
    required this.email,
    required this.firstName,
    required this.lastName,
    required this.role,
  });

  final String id;
  final String email;
  final String firstName;
  final String lastName;
  final UserRole role;

  String get fullName => '$firstName $lastName';

  @override
  List<Object?> get props => [id, email, firstName, lastName, role];
}
