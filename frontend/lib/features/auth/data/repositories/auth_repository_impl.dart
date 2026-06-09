/// Implementación del repositorio de autenticación.
/// Orquesta datasources local y remoto.
import 'dart:convert';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/errors/failures.dart';
import '../../domain/entities/user_entity.dart';
import '../datasources/auth_local_datasource.dart';
import '../datasources/auth_remote_datasource.dart';
import '../models/user_model.dart';

final authRepositoryProvider = Provider<AuthRepositoryImpl>((ref) {
  return AuthRepositoryImpl(
    ref.watch(authRemoteDataSourceProvider),
    ref.watch(authLocalDataSourceProvider),
  );
});

class AuthRepositoryImpl {
  AuthRepositoryImpl(this._remote, this._local);

  final AuthRemoteDataSource _remote;
  final AuthLocalDataSource _local;

  /// Inicia sesión y persiste tokens.
  Future<UserEntity> login(String email, String password) async {
    try {
      final response = await _remote.login(email, password);
      if (response['success'] != true) {
        throw AuthFailure(response['message'] ?? 'Error de autenticación');
      }

      final data = response['data'] as Map<String, dynamic>;
      await _local.saveTokens(
        accessToken: data['accessToken'] as String,
        refreshToken: data['refreshToken'] as String,
      );

      final user = UserModel.fromJson(data['user'] as Map<String, dynamic>);
      await _local.saveUserData(jsonEncode(data['user']));
      return user.toEntity();
    } on AuthFailure {
      rethrow;
    } on Exception catch (e) {
      final msg = _extractError(e);
      throw AuthFailure(msg);
    }
  }

  /// Recupera sesión desde almacenamiento local.
  Future<UserEntity?> getCurrentUser() async {
    final token = await _local.getAccessToken();
    if (token == null) return null;

    try {
      final response = await _remote.getProfile();
      if (response['success'] == true) {
        return UserModel.fromJson(response['data'] as Map<String, dynamic>).toEntity();
      }
    } catch (_) {
      await _local.clearTokens();
    }
    return null;
  }

  /// Cierra sesión y limpia tokens.
  Future<void> logout() async {
    final refresh = await _local.getRefreshToken();
    try {
      await _remote.logout(refresh);
    } catch (_) {}
    await _local.clearTokens();
  }

  String _extractError(Exception e) {
    if (e is AuthFailure) return e.message;
    return 'Error de conexión. Verifique su red.';
  }
}
