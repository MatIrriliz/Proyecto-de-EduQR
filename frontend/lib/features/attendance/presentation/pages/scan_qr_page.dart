/// Página de escaneo QR para registro de asistencia.
/// Usa mobile_scanner en Android/iOS; input manual en web.
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:mobile_scanner/mobile_scanner.dart';
import '../../../../core/network/dio_client.dart';

class ScanQrPage extends ConsumerStatefulWidget {
  const ScanQrPage({super.key});

  @override
  ConsumerState<ScanQrPage> createState() => _ScanQrPageState();
}

class _ScanQrPageState extends ConsumerState<ScanQrPage> {
  bool _isProcessing = false;
  final _tokenController = TextEditingController();

  Future<void> _registerAttendance(String token) async {
    if (_isProcessing) return;
    setState(() => _isProcessing = true);

    try {
      final dio = ref.read(dioProvider);
      final response = await dio.post('/attendance/register', data: {'qrToken': token});

      if (mounted) {
        final data = response.data['data'];
        _showSuccess(data['classTitle'] as String? ?? 'Clase');
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(_parseError(e)),
            backgroundColor: Theme.of(context).colorScheme.error,
          ),
        );
      }
    } finally {
      if (mounted) setState(() => _isProcessing = false);
    }
  }

  void _showSuccess(String classTitle) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        icon: const Icon(Icons.check_circle, color: Colors.green, size: 48),
        title: const Text('¡Asistencia registrada!'),
        content: Text('Clase: $classTitle'),
        actions: [
          TextButton(onPressed: () { Navigator.pop(ctx); context.go('/student'); }, child: const Text('OK')),
        ],
      ),
    );
  }

  String _parseError(dynamic e) {
    if (e is Exception) {
      return 'Error al registrar asistencia. Verifique el código.';
    }
    return 'Error desconocido';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Escanear QR')),
      body: kIsWeb ? _buildWebInput() : _buildScanner(),
    );
  }

  Widget _buildScanner() {
    return Stack(
      children: [
        MobileScanner(
          onDetect: (capture) {
            final barcodes = capture.barcodes;
            for (final barcode in barcodes) {
              final value = barcode.rawValue;
              if (value != null) {
                _registerAttendance(value);
                break;
              }
            }
          },
        ),
        if (_isProcessing)
          Container(
            color: Colors.black54,
            child: const Center(child: CircularProgressIndicator()),
          ),
      ],
    );
  }

  Widget _buildWebInput() {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          const Text('En web, ingrese el token QR o use código manual'),
          const SizedBox(height: 16),
          TextField(
            controller: _tokenController,
            decoration: const InputDecoration(labelText: 'Token QR'),
          ),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: _isProcessing
                ? null
                : () => _registerAttendance(_tokenController.text.trim()),
            child: _isProcessing
                ? const CircularProgressIndicator()
                : const Text('REGISTRAR'),
          ),
          TextButton(
            onPressed: () => context.go('/student/manual'),
            child: const Text('Usar código manual'),
          ),
        ],
      ),
    );
  }
}
