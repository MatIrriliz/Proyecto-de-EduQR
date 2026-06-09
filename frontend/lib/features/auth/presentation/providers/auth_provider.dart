/// Provider de estado de autenticación con Riverpod.
/// Gestiona login, logout y sesión persistente.
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../data/repositories/auth_repository_impl.dart';
import '../../domain/entities/user_entity.dart';

/// Estado de autenticación de la aplicación.
class AuthState {
  const AuthState({this.user, this.isLoading = false, this.error});

  final UserEntity? user;
  final bool isLoading;
  final String? error;

  bool get isAuthenticated => user != null;

  AuthState copyWith({UserEntity? user, bool? isLoading, String? error}) {
    return AuthState(
      user: user ?? this.user,
      isLoading: isLoading ?? this.isLoading,
      error: error,
    );
  }
}

/// Notifier que controla el ciclo de vida de la sesión.
class AuthNotifier extends StateNotifier<AuthState> {
  AuthNotifier(this._repository) : super(const AuthState()) {
    _checkSession();
  }

  final AuthRepositoryImpl _repository;

  /// Verifica si hay sesión activa al iniciar la app.
  Future<void> _checkSession() async {
    state = state.copyWith(isLoading: true);
    final user = await _repository.getCurrentUser();
    state = AuthState(user: user, isLoading: false);
  }

  /// Ejecuta login con credenciales institucionales.
  Future<bool> login(String email, String password) async {
    state = state.copyWith(isLoading: true, error: null);
    try {
      final user = await _repository.login(email, password);
      state = AuthState(user: user, isLoading: false);
      return true;
    } catch (e) {
      state = state.copyWith(isLoading: false, error: e.toString());
      return false;
    }
  }

  /// Cierra sesión y limpia estado.
  Future<void> logout() async {
    await _repository.logout();
    state = const AuthState();
  }
}

final authStateProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier(ref.watch(authRepositoryProvider));
});
