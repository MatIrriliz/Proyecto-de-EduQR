/// Router declarativo con GoRouter y guards por rol RBAC.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/domain/entities/user_entity.dart';
import '../../features/auth/presentation/pages/login_page.dart';
import '../../features/auth/presentation/providers/auth_provider.dart';
import '../../features/dashboard/presentation/pages/root_dashboard_page.dart';
import '../../features/dashboard/presentation/pages/teacher_dashboard_page.dart';
import '../../features/dashboard/presentation/pages/student_dashboard_page.dart';
import '../../features/attendance/presentation/pages/scan_qr_page.dart';
import '../../features/attendance/presentation/pages/manual_code_page.dart';
import '../../features/attendance/presentation/pages/attendance_history_page.dart';
import '../../features/classes/presentation/pages/teacher_classes_page.dart';
import '../../features/classes/presentation/pages/class_detail_page.dart';

/// Provider del router con redirección basada en autenticación y rol.
final appRouterProvider = Provider<GoRouter>((ref) {
  final authState = ref.watch(authStateProvider);

  return GoRouter(
    initialLocation: '/login',
    redirect: (context, state) {
      final isLoading = authState.isLoading;
      final isLoggedIn = authState.isAuthenticated;
      final isLoginRoute = state.matchedLocation == '/login';

      if (isLoading) return null;
      if (!isLoggedIn && !isLoginRoute) return '/login';
      if (isLoggedIn && isLoginRoute) {
        return _homeForRole(authState.user!.role);
      }
      return null;
    },
    routes: [
      GoRoute(path: '/login', builder: (_, __) => const LoginPage()),

      // Root
      GoRoute(
        path: '/admin',
        builder: (_, __) => const RootDashboardPage(),
      ),

      // Teacher
      GoRoute(
        path: '/teacher',
        builder: (_, __) => const TeacherDashboardPage(),
        routes: [
          GoRoute(
            path: 'classes',
            builder: (_, __) => const TeacherClassesPage(),
          ),
          GoRoute(
            path: 'classes/:id',
            builder: (_, state) => ClassDetailPage(
              classId: state.pathParameters['id']!,
            ),
          ),
        ],
      ),

      // Student
      GoRoute(
        path: '/student',
        builder: (_, __) => const StudentDashboardPage(),
        routes: [
          GoRoute(path: 'scan', builder: (_, __) => const ScanQrPage()),
          GoRoute(path: 'manual', builder: (_, __) => const ManualCodePage()),
          GoRoute(
            path: 'attendance-history',
            builder: (_, __) => const AttendanceHistoryPage(),
          ),
        ],
      ),
    ],
    errorBuilder: (_, state) => Scaffold(
      body: Center(child: Text('Ruta no encontrada: ${state.uri}')),
    ),
  );
});

String _homeForRole(UserRole role) {
  switch (role) {
    case UserRole.root:
      return '/admin';
    case UserRole.teacher:
      return '/teacher';
    case UserRole.student:
      return '/student';
  }
}
