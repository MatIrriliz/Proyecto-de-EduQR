/// Provider de estadísticas globales para dashboard root.
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/network/dio_client.dart';

final globalStatsProvider = FutureProvider<Map<String, dynamic>>((ref) async {
  final dio = ref.watch(dioProvider);
  final response = await dio.get('/stats/global');
  return response.data['data'] as Map<String, dynamic>;
});
