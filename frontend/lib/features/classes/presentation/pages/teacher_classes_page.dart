/// Listado y creación de clases del docente.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/network/dio_client.dart';
import '../providers/classes_provider.dart';

class TeacherClassesPage extends ConsumerWidget {
  const TeacherClassesPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final classesAsync = ref.watch(teacherClassesProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Mis Clases'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add),
            onPressed: () => _showCreateDialog(context, ref),
          ),
        ],
      ),
      body: classesAsync.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => Center(child: Text('Error: $e')),
        data: (classes) {
          if (classes.isEmpty) {
            return const Center(child: Text('No hay clases. Crea una nueva.'));
          }
          return ListView.builder(
            padding: const EdgeInsets.all(16),
            itemCount: classes.length,
            itemBuilder: (context, index) {
              final c = classes[index] as Map<String, dynamic>;
              final isOpen = c['status'] == 'open';
              return Card(
                child: ListTile(
                  leading: Icon(
                    isOpen ? Icons.circle : Icons.circle_outlined,
                    color: isOpen ? Colors.green : Colors.grey,
                  ),
                  title: Text(c['title'] as String? ?? ''),
                  subtitle: Text('${c['subjectName']} — ${c['sectionName']}'),
                  trailing: Chip(
                    label: Text(isOpen ? 'Abierta' : 'Cerrada'),
                    backgroundColor: isOpen ? Colors.green.shade100 : Colors.grey.shade200,
                  ),
                  onTap: () => context.go('/teacher/classes/${c['id']}'),
                ),
              );
            },
          );
        },
      ),
    );
  }

  void _showCreateDialog(BuildContext context, WidgetRef ref) {
    final titleController = TextEditingController();
    String? sectionId;
    int? expiresInMinutes;

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Nueva Clase'),
        content: StatefulBuilder(
          builder: (context, setState) {
            final sectionsAsync = ref.watch(sectionsProvider);
            return Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: titleController,
                  decoration: const InputDecoration(labelText: 'Título de la clase'),
                ),
                const SizedBox(height: 12),
                sectionsAsync.when(
                  loading: () => const CircularProgressIndicator(),
                  error: (e, _) => Text('Error: $e'),
                  data: (sections) => DropdownButtonFormField<String>(
                    decoration: const InputDecoration(labelText: 'Sección'),
                    items: sections.map((s) {
                      final m = s as Map<String, dynamic>;
                      return DropdownMenuItem(
                        value: m['id'] as String,
                        child: Text('${m['subjectName']} — ${m['name']}'),
                      );
                    }).toList(),
                    onChanged: (v) => setState(() => sectionId = v),
                  ),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<int?>(
                  decoration: const InputDecoration(labelText: 'Expiración QR'),
                  items: const [
                    DropdownMenuItem(value: null, child: Text('Sin expiración')),
                    DropdownMenuItem(value: 10, child: Text('10 minutos')),
                    DropdownMenuItem(value: 15, child: Text('15 minutos')),
                    DropdownMenuItem(value: 30, child: Text('30 minutos')),
                  ],
                  onChanged: (v) => setState(() => expiresInMinutes = v),
                ),
              ],
            );
          },
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancelar')),
          ElevatedButton(
            onPressed: () async {
              if (titleController.text.isEmpty || sectionId == null) return;
              try {
                final dio = ref.read(dioProvider);
                await dio.post('/classes', data: {
                  'title': titleController.text,
                  'sectionId': sectionId,
                  'expiresInMinutes': expiresInMinutes,
                });
                ref.invalidate(teacherClassesProvider);
                if (ctx.mounted) Navigator.pop(ctx);
              } catch (e) {
                if (ctx.mounted) {
                  ScaffoldMessenger.of(ctx).showSnackBar(
                    SnackBar(content: Text('Error: $e')),
                  );
                }
              }
            },
            child: const Text('Crear'),
          ),
        ],
      ),
    );
  }
}
