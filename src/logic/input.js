/**
 * Funciones para editar la operación que el usuario está capturando.
 */

/**
 * Elimina el último carácter de la captura.
 * Si la captura está vacía, la regresa sin cambios.
 */
export function deleteLastChar(input) {
  if (typeof input !== 'string' || input.length === 0) {
    return '';
  }
  // Array.from respeta caracteres como "×" y "÷" aunque ocupen más de un byte.
  return Array.from(input).slice(0, -1).join('');
}

// Operadores del teclado que separan un número del siguiente.
const SEPARATORS = ['+', '−', '-', '×', '÷', '^'];

/**
 * Cambia el signo del número que se está capturando (tecla ±, HU-04).
 * Ejemplos: "12" → "−12", "5×3" → "5×−3", "5×−3" → "5×3".
 */
export function toggleSign(input) {
  const chars = Array.from(typeof input === 'string' ? input : '');
  // Inicio del número actual: después del último separador.
  let start = chars.length;
  while (start > 0 && /[0-9.]/.test(chars[start - 1])) {
    start -= 1;
  }

  const sign = chars[start - 1];
  const isUnaryMinus =
    (sign === '−' || sign === '-') &&
    (start - 1 === 0 || SEPARATORS.includes(chars[start - 2]));

  if (isUnaryMinus) {
    chars.splice(start - 1, 1);
  } else {
    chars.splice(start, 0, '−');
  }
  return chars.join('');
}
