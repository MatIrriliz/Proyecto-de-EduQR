/// Cliente HTTP Dio con interceptor JWT.
/// Gestiona autenticación automática en cada request.
import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../config/app_config.dart';
import '../../features/auth/data/datasources/auth_local_datasource.dart';

/// Provider del cliente Dio configurado.
final dioProvider = Provider<Dio>((ref) {
  final localDataSource = ref.watch(authLocalDataSourceProvider);
  final dio = Dio(
    BaseOptions(
      baseUrl: AppConfig.apiBaseUrl,
      connectTimeout: const Duration(seconds: 15),
      receiveTimeout: const Duration(seconds: 15),
      headers: {'Content-Type': 'application/json'},
    ),
  );

  dio.interceptors.add(
    InterceptorsWrapper(
      onRequest: (options, handler) async {
        final token = await localDataSource.getAccessToken();
        if (token != null) {
          options.headers['Authorization'] = 'Bearer $token';
        }
        handler.next(options);
      },
      onError: (error, handler) async {
        if (error.response?.statusCode == 401) {
          final refreshed = await _tryRefreshToken(dio, localDataSource);
          if (refreshed) {
            final opts = error.requestOptions;
            final token = await localDataSource.getAccessToken();
            opts.headers['Authorization'] = 'Bearer $token';
            final response = await dio.fetch(opts);
            return handler.resolve(response);
          }
        }
        handler.next(error);
      },
    ),
  );

  return dio;
});

/// Intenta renovar el access token con el refresh token almacenado.
Future<bool> _tryRefreshToken(Dio dio, AuthLocalDataSource local) async {
  try {
    final refreshToken = await local.getRefreshToken();
    if (refreshToken == null) return false;

    final response = await Dio(BaseOptions(baseUrl: AppConfig.apiBaseUrl)).post(
      '/auth/refresh',
      data: {'refreshToken': refreshToken},
    );

    if (response.data['success'] == true) {
      await local.saveAccessToken(response.data['data']['accessToken']);
      return true;
    }
    return false;
  } catch (_) {
    await local.clearTokens();
    return false;
  }
}
