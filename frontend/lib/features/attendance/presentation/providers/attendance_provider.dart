/// Providers de asistencia para estudiantes.
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/network/dio_client.dart';

/// Registra asistencia por QR token o código manual.
final registerAttendanceProvider = FutureProvider.family<Map<String, dynamic>, Map<String, String>>(
  (ref, params) async {
    final dio = ref.watch(dioProvider);
    final response = await dio.post('/attendance/register', data: params);
    return response.data['data'] as Map<String, dynamic>;
  },
);

/// Historial de asistencia del estudiante.
final attendanceHistoryProvider = FutureProvider<List<dynamic>>((ref) async {
  final dio = ref.watch(dioProvider);
  final response = await dio.get('/attendance/history');
  return response.data['data'] as List<dynamic>;
});
