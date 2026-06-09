/// Punto de entrada de la aplicación EduQR.
/// Inicializa Riverpod ProviderScope y ejecuta la app.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'app.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(
    const ProviderScope(
      child: EduQRApp(),
    ),
  );
}
