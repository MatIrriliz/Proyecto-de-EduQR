# EduQR — Guía de Instalación Local

## Requisitos Previos

| Herramienta | Versión Mínima |
|-------------|----------------|
| Node.js | 18+ |
| PostgreSQL | 14+ |
| Flutter SDK | 3.16+ |
| Git | Cualquier versión reciente |

Opcional: Android Studio (Android), Xcode (iOS), Chrome (Web).

---

## 1. Clonar el Proyecto

```bash
cd eduqr
```

---

## 2. Base de Datos PostgreSQL

```bash
# Crear base de datos
psql -U postgres -c "CREATE DATABASE eduqr;"

# Ejecutar schema
psql -U postgres -d eduqr -f backend/database/schema.sql
```

---

## 3. Backend (Node.js)

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con credenciales de PostgreSQL y JWT_SECRET

# Poblar datos de prueba
npm run seed

# Iniciar servidor en desarrollo
npm run dev
```

El API estará disponible en: `http://localhost:3000`

Verificar: `http://localhost:3000/health`

### Credenciales de Prueba

| Rol | Email | Contraseña |
|-----|-------|------------|
| Root | admin@utem.cl | Admin123! |
| Docente | profesor@utem.cl | Admin123! |
| Estudiante | estudiante01@utem.cl | Admin123! |

---

## 4. Frontend (Flutter)

```bash
cd frontend

# Obtener dependencias
flutter pub get

# Ejecutar en Web
flutter run -d chrome --dart-define=API_URL=http://localhost:3000/api/v1

# Ejecutar en Android (emulador o dispositivo)
flutter run -d android --dart-define=API_URL=http://10.0.2.2:3000/api/v1

# Ejecutar en iOS (macOS requerido)
flutter run -d ios --dart-define=API_URL=http://localhost:3000/api/v1
```

> **Nota Android:** Usar `10.0.2.2` en lugar de `localhost` para acceder al host desde el emulador.

---

## 5. Verificación del Sistema

1. Abrir app Flutter → Login con `estudiante01@utem.cl`
2. Login con `profesor@utem.cl` → Crear clase → Ver QR
3. Como estudiante → Escanear QR o ingresar código manual
4. Login con `admin@utem.cl` → Ver dashboard de estadísticas

---

## Solución de Problemas

| Problema | Solución |
|----------|----------|
| Error conexión BD | Verificar PostgreSQL activo y credenciales en `.env` |
| CORS error | Agregar origen Flutter en `CORS_ORIGINS` del `.env` |
| Token expirado | El cliente renueva automáticamente; si falla, re-login |
| Flutter no encontrado | Instalar SDK desde https://flutter.dev |
