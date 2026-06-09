/**
 * Script de seed — crea usuario root y datos de prueba.
 * Ejecutar: npm run seed
 */
require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const bcrypt = require('bcrypt');
const { pool, query } = require('../config/database');
const logger = require('../config/logger');

const BCRYPT_ROUNDS = 12;
const DEFAULT_PASSWORD = 'Admin123!';

async function seed() {
  try {
    logger.info('Iniciando seed de datos...');

    // Usuario root
    const rootHash = await bcrypt.hash(DEFAULT_PASSWORD, BCRYPT_ROUNDS);
    await query(
      `INSERT INTO users (email, password_hash, first_name, last_name, role)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO UPDATE SET password_hash = $2`,
      ['admin@utem.cl', rootHash, 'Administrador', 'Root', 'root']
    );

    // Docente de prueba
    const teacherHash = await bcrypt.hash(DEFAULT_PASSWORD, BCRYPT_ROUNDS);
    const teacherResult = await query(
      `INSERT INTO users (email, password_hash, first_name, last_name, role)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO UPDATE SET password_hash = $2
       RETURNING id`,
      ['profesor@utem.cl', teacherHash, 'Carlos', 'Mendoza', 'teacher']
    );
    const teacherId = teacherResult.rows[0].id;

    // Estudiantes de prueba
    const studentHash = await bcrypt.hash(DEFAULT_PASSWORD, BCRYPT_ROUNDS);
    const students = [
      ['estudiante01@utem.cl', 'Ana', 'García'],
      ['estudiante02@utem.cl', 'Luis', 'Torres'],
      ['estudiante03@utem.cl', 'María', 'López'],
    ];

    const studentIds = [];
    for (const [email, firstName, lastName] of students) {
      const result = await query(
        `INSERT INTO users (email, password_hash, first_name, last_name, role)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO UPDATE SET password_hash = $2
         RETURNING id`,
        [email, studentHash, firstName, lastName, 'student']
      );
      studentIds.push(result.rows[0].id);
    }

    // Estructura académica
    const careerResult = await query(
      `INSERT INTO careers (id, name, code) VALUES ($1, $2, $3)
       ON CONFLICT (code) DO NOTHING RETURNING id`,
      ['a0000000-0000-0000-0000-000000000001', 'Ingeniería en Informática', 'INF']
    );
    const careerId = careerResult.rows[0]?.id || 'a0000000-0000-0000-0000-000000000001';

    const subjectResult = await query(
      `INSERT INTO subjects (id, career_id, name, code) VALUES ($1, $2, $3, $4)
       ON CONFLICT (code) DO NOTHING RETURNING id`,
      ['b0000000-0000-0000-0000-000000000001', careerId, 'Programación Web', 'INF-301']
    );
    const subjectId = subjectResult.rows[0]?.id || 'b0000000-0000-0000-0000-000000000001';

    const sectionResult = await query(
      `INSERT INTO sections (id, subject_id, name, semester) VALUES ($1, $2, $3, $4)
       ON CONFLICT DO NOTHING RETURNING id`,
      ['c0000000-0000-0000-0000-000000000001', subjectId, 'Sección A', '2026-1']
    );
    const sectionId = sectionResult.rows[0]?.id || 'c0000000-0000-0000-0000-000000000001';

    // Asignaciones
    await query(
      'INSERT INTO section_teachers (section_id, teacher_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [sectionId, teacherId]
    );
    for (const studentId of studentIds) {
      await query(
        'INSERT INTO section_students (section_id, student_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [sectionId, studentId]
      );
    }

    logger.info('Seed completado exitosamente');
    console.log('\n=== Credenciales de prueba ===');
    console.log('Root:       admin@utem.cl / Admin123!');
    console.log('Docente:    profesor@utem.cl / Admin123!');
    console.log('Estudiante: estudiante01@utem.cl / Admin123!');
    console.log('===============================\n');
  } catch (err) {
    logger.error('Error en seed', { error: err.message });
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seed();
