/// Dashboard del administrador root con estadísticas globales.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../../shared/widgets/responsive_layout.dart';
import '../../../../shared/widgets/stat_card.dart';
import '../providers/stats_provider.dart';

class RootDashboardPage extends ConsumerWidget {
  const RootDashboardPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authStateProvider).user!;
    final statsAsync = ref.watch(globalStatsProvider);

    return RoleScaffold(
      title: 'EduQR — Administración',
      selectedIndex: 0,
      onDestinationSelected: (_) {},
      actions: [
        IconButton(
          icon: const Icon(Icons.logout),
          onPressed: () => ref.read(authStateProvider.notifier).logout(),
        ),
      ],
      destinations: const [
        NavigationDestination(icon: Icon(Icons.dashboard_outlined), selectedIcon: Icon(Icons.dashboard), label: 'Dashboard'),
        NavigationDestination(icon: Icon(Icons.people_outlined), selectedIcon: Icon(Icons.people), label: 'Usuarios'),
        NavigationDestination(icon: Icon(Icons.school_outlined), selectedIcon: Icon(Icons.school), label: 'Académico'),
      ],
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Panel de Administración', style: Theme.of(context).textTheme.headlineSmall),
            Text('Hola, ${user.fullName}', style: Theme.of(context).textTheme.bodyLarge),
            const SizedBox(height: 24),
            statsAsync.when(
              loading: () => const Center(child: CircularProgressIndicator()),
              error: (e, _) => Text('Error cargando estadísticas: $e'),
              data: (stats) => _StatsGrid(stats: stats),
            ),
          ],
        ),
      ),
    );
  }
}

class _StatsGrid extends StatelessWidget {
  const _StatsGrid({required this.stats});
  final Map<String, dynamic> stats;

  @override
  Widget build(BuildContext context) {
    final users = stats['users'] as Map<String, dynamic>? ?? {};
    final classes = stats['classes'] as Map<String, dynamic>? ?? {};

    return LayoutBuilder(
      builder: (context, constraints) {
        final crossAxisCount = constraints.maxWidth > 800 ? 4 : 2;
        return GridView.count(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          crossAxisCount: crossAxisCount,
          mainAxisSpacing: 16,
          crossAxisSpacing: 16,
          childAspectRatio: 1.5,
          children: [
            StatCard(
              title: 'Usuarios',
              value: '${users['total'] ?? 0}',
              icon: Icons.people,
            ),
            StatCard(
              title: 'Clases',
              value: '${classes['total'] ?? 0}',
              icon: Icons.class_,
              subtitle: '${classes['open'] ?? 0} abiertas',
            ),
            StatCard(
              title: 'Asistencias',
              value: '${stats['attendance']?['totalRegistrations'] ?? 0}',
              icon: Icons.check_circle,
            ),
            StatCard(
              title: 'Quiz',
              value: '${stats['quizzes']?['totalAttempts'] ?? 0}',
              icon: Icons.quiz,
              subtitle: 'intentos totales',
            ),
          ],
        );
      },
    );
  }
}
