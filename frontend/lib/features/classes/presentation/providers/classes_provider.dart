/// Providers de clases para docentes.
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/network/dio_client.dart';

final teacherClassesProvider = FutureProvider<List<dynamic>>((ref) async {
  final dio = ref.watch(dioProvider);
  final response = await dio.get('/classes');
  return response.data['data'] as List<dynamic>;
});

final classAttendanceCodeProvider = FutureProvider.family<Map<String, dynamic>, String>(
  (ref, classId) async {
    final dio = ref.watch(dioProvider);
    final response = await dio.get('/classes/$classId/attendance-code');
    return response.data['data'] as Map<String, dynamic>;
  },
);

final classAttendanceListProvider = FutureProvider.family<List<dynamic>, String>(
  (ref, classId) async {
    final dio = ref.watch(dioProvider);
    final response = await dio.get('/classes/$classId/attendance');
    return response.data['data'] as List<dynamic>;
  },
);

final sectionsProvider = FutureProvider<List<dynamic>>((ref) async {
  final dio = ref.watch(dioProvider);
  final response = await dio.get('/academic/sections');
  return response.data['data'] as List<dynamic>;
});
