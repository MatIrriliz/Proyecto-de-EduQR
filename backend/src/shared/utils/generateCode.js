/**
 * Generador de códigos manuales de asistencia.
 * Produce cadenas alfanuméricas de 6 caracteres en mayúsculas.
 */
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Genera un código manual de 6 caracteres.
 * Excluye caracteres ambiguos (0, O, 1, I) para facilitar lectura.
 * @returns {string}
 */
function generateManualCode() {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
  }
  return code;
}

module.exports = { generateManualCode };
