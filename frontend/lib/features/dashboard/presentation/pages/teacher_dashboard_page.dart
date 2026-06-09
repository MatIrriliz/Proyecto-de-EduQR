/// Dashboard principal del docente.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../../shared/widgets/responsive_layout.dart';

class TeacherDashboardPage extends ConsumerWidget {
  const TeacherDashboardPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authStateProvider).user!;

    return RoleScaffold(
      title: 'EduQR — Docente',
      selectedIndex: 0,
      onDestinationSelected: (i) {
        if (i == 1) context.go('/teacher/classes');
      },
      actions: [
        IconButton(
          icon: const Icon(Icons.logout),
          onPressed: () => ref.read(authStateProvider.notifier).logout(),
        ),
      ],
      destinations: const [
        NavigationDestination(icon: Icon(Icons.home_outlined), selectedIcon: Icon(Icons.home), label: 'Inicio'),
        NavigationDestination(icon: Icon(Icons.class_outlined), selectedIcon: Icon(Icons.class_), label: 'Clases'),
      ],
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.go('/teacher/classes'),
        icon: const Icon(Icons.add),
        label: const Text('Nueva Clase'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Bienvenido, ${user.fullName}',
                style: Theme.of(context).textTheme.headlineSmall),
            const SizedBox(height: 8),
            Text(
              'Gestiona clases, asistencia, quiz y encuestas',
              style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                    color: Theme.of(context).colorScheme.onSurfaceVariant,
                  ),
            ),
            const SizedBox(height: 32),
            Card(
              child: ListTile(
                leading: const Icon(Icons.class_, size: 40),
                title: const Text('Mis Clases'),
                subtitle: const Text('Crear clases, generar QR y revisar asistencia'),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => context.go('/teacher/classes'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
