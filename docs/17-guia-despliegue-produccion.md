# EduQR — Guía de Despliegue en Producción

## Arquitectura de Producción

```
                    ┌─────────────┐
                    │   CDN /     │
                    │ Flutter Web │
                    └──────┬──────┘
                           │ HTTPS
┌──────────┐        ┌──────▼──────┐        ┌────────────┐
│ App Store│        │   Nginx     │        │ PostgreSQL │
│ Play Store│──────►│  Reverse    │───────►│  (Managed) │
│ (Flutter) │       │   Proxy     │        └────────────┘
└──────────┘        └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  Node.js    │
                    │  PM2/Docker │
                    └─────────────┘
```

---

## 1. Backend — Docker (Recomendado)

### Dockerfile

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
EXPOSE 3000
CMD ["node", "src/index.js"]
```

### docker-compose.yml

```yaml
version: '3.8'
services:
  api:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=db
      - DB_NAME=eduqr
      - DB_USER=eduqr
      - DB_PASSWORD=${DB_PASSWORD}
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - db

  db:
    image: postgres:16-alpine
    volumes:
      - pgdata:/var/lib/postgresql/data
      - ./backend/database/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql
    environment:
      - POSTGRES_DB=eduqr
      - POSTGRES_USER=eduqr
      - POSTGRES_PASSWORD=${DB_PASSWORD}

volumes:
  pgdata:
```

```bash
docker compose up -d
docker compose exec api npm run seed
```

---

## 2. Backend — PM2 (Alternativa)

```bash
npm install -g pm2
cd backend
NODE_ENV=production pm2 start src/index.js --name eduqr-api
pm2 save
pm2 startup
```

---

## 3. Nginx Reverse Proxy

```nginx
server {
    listen 443 ssl http2;
    server_name api.eduqr.universidad.cl;

    ssl_certificate /etc/letsencrypt/live/api.eduqr.universidad.cl/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.eduqr.universidad.cl/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 4. Flutter Web

```bash
cd frontend
flutter build web --dart-define=API_URL=https://api.eduqr.universidad.cl/api/v1 --release
```

Desplegar contenido de `build/web/` en:
- Firebase Hosting
- Netlify
- Nginx estático
- AWS S3 + CloudFront

---

## 5. Flutter Mobile

```bash
# Android
flutter build appbundle --dart-define=API_URL=https://api.eduqr.universidad.cl/api/v1

# iOS
flutter build ipa --dart-define=API_URL=https://api.eduqr.universidad.cl/api/v1
```

---

## 6. Variables de Entorno Producción

| Variable | Valor Producción |
|----------|------------------|
| `NODE_ENV` | `production` |
| `JWT_SECRET` | String aleatorio ≥ 64 caracteres |
| `CORS_ORIGINS` | Solo dominios autorizados |
| `DB_PASSWORD` | Contraseña fuerte única |
| `INSTITUTIONAL_EMAIL_DOMAIN` | Dominio real de la universidad |

---

## 7. Checklist de Seguridad

- [ ] HTTPS en todos los endpoints
- [ ] JWT_SECRET único y seguro
- [ ] PostgreSQL no expuesto públicamente
- [ ] Rate limiting activo
- [ ] Backups automáticos de BD
- [ ] Logs centralizados (ELK, Datadog, etc.)
- [ ] Firewall configurado
