-- EduQR — Datos iniciales de prueba
-- Contraseña para todos: Admin123! (bcrypt hash generado por la app)

-- Nota: ejecutar después de iniciar el servidor con npm run seed
-- o usar el endpoint de seed interno

-- Usuario root por defecto (password: Admin123!)
-- El hash se genera en seed.js del backend

INSERT INTO careers (id, name, code) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Ingeniería en Informática', 'INF'),
    ('a0000000-0000-0000-0000-000000000002', 'Ingeniería Civil', 'CIV')
ON CONFLICT DO NOTHING;

INSERT INTO subjects (id, career_id, name, code) VALUES
    ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'Programación Web', 'INF-301'),
    ('b0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 'Bases de Datos', 'INF-302')
ON CONFLICT DO NOTHING;

INSERT INTO sections (id, subject_id, name, semester) VALUES
    ('c0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Sección A', '2026-1'),
    ('c0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001', 'Sección B', '2026-1')
ON CONFLICT DO NOTHING;
