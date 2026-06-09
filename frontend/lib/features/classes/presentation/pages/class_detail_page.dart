/// Detalle de clase con QR, código manual y lista de asistencia.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:intl/intl.dart';
import '../../../../core/network/dio_client.dart';
import '../providers/classes_provider.dart';

class ClassDetailPage extends ConsumerWidget {
  const ClassDetailPage({super.key, required this.classId});
  final String classId;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final codeAsync = ref.watch(classAttendanceCodeProvider(classId));
    final attendanceAsync = ref.watch(classAttendanceListProvider(classId));

    return Scaffold(
      appBar: AppBar(
        title: const Text('Detalle de Clase'),
        actions: [
          IconButton(
            icon: const Icon(Icons.close),
            tooltip: 'Cerrar clase',
            onPressed: () => _closeClass(context, ref),
          ),
        ],
      ),
      body: codeAsync.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => Center(child: Text('Error: $e')),
        data: (code) => SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Column(
            children: [
              if (code['isExpired'] == true)
                const Chip(
                  label: Text('QR EXPIRADO'),
                  backgroundColor: Colors.red,
                ),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    children: [
                      QrImageView(
                        data: code['qrToken'] as String,
                        version: QrVersions.auto,
                        size: 200,
                      ),
                      const SizedBox(height: 16),
                      Text(
                        'Código Manual: ${code['manualCode']}',
                        style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                              letterSpacing: 4,
                              fontWeight: FontWeight.bold,
                            ),
                      ),
                      if (code['expiresAt'] != null)
                        Text(
                          'Expira: ${DateFormat('HH:mm').format(DateTime.parse(code['expiresAt'] as String))}',
                        ),
                      Text('Asistentes: ${code['attendanceCount']}'),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 24),
              Text('Lista de Asistencia', style: Theme.of(context).textTheme.titleLarge),
              attendanceAsync.when(
                loading: () => const CircularProgressIndicator(),
                error: (e, _) => Text('Error: $e'),
                data: (list) => ListView.builder(
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  itemCount: list.length,
                  itemBuilder: (context, i) {
                    final a = list[i] as Map<String, dynamic>;
                    return ListTile(
                      leading: const Icon(Icons.person),
                      title: Text('${a['firstName']} ${a['lastName']}'),
                      subtitle: Text(a['email'] as String? ?? ''),
                      trailing: Text(
                        DateFormat('HH:mm').format(
                          DateTime.parse(a['registeredAt'] as String),
                        ),
                      ),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _closeClass(BuildContext context, WidgetRef ref) async {
    try {
      final dio = ref.read(dioProvider);
      await dio.patch('/classes/$classId/close');
      ref.invalidate(classAttendanceCodeProvider(classId));
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Clase cerrada')),
        );
      }
    } catch (e) {
      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Error: $e')),
        );
      }
    }
  }
}
