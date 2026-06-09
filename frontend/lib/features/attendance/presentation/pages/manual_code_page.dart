/// Página de registro de asistencia por código manual.
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../../../core/network/dio_client.dart';

class ManualCodePage extends ConsumerStatefulWidget {
  const ManualCodePage({super.key});

  @override
  ConsumerState<ManualCodePage> createState() => _ManualCodePageState();
}

class _ManualCodePageState extends ConsumerState<ManualCodePage> {
  final _codeController = TextEditingController();
  bool _isLoading = false;

  Future<void> _submit() async {
    final code = _codeController.text.trim().toUpperCase();
    if (code.length != 6) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('El código debe tener 6 caracteres')),
      );
      return;
    }

    setState(() => _isLoading = true);
    try {
      final dio = ref.read(dioProvider);
      final response = await dio.post('/attendance/register', data: {'manualCode': code});
      final data = response.data['data'];

      if (mounted) {
        showDialog(
          context: context,
          builder: (ctx) => AlertDialog(
            icon: const Icon(Icons.check_circle, color: Colors.green, size: 48),
            title: const Text('¡Asistencia registrada!'),
            content: Text('Clase: ${data['classTitle']}'),
            actions: [
              TextButton(
                onPressed: () { Navigator.pop(ctx); context.go('/student'); },
                child: const Text('OK'),
              ),
            ],
          ),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: const Text('Código inválido o expirado'),
            backgroundColor: Theme.of(context).colorScheme.error,
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Código Manual')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            const Text('Ingresa el código de 6 dígitos proporcionado por el docente'),
            const SizedBox(height: 24),
            TextField(
              controller: _codeController,
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 32, letterSpacing: 8, fontWeight: FontWeight.bold),
              maxLength: 6,
              textCapitalization: TextCapitalization.characters,
              decoration: const InputDecoration(
                counterText: '',
                hintText: 'ABC123',
              ),
            ),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: _isLoading ? null : _submit,
              child: _isLoading
                  ? const CircularProgressIndicator()
                  : const Text('REGISTRAR ASISTENCIA'),
            ),
          ],
        ),
      ),
    );
  }
}
