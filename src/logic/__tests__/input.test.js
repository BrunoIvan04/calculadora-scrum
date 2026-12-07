import { deleteLastChar, toggleSign } from '../input';

describe('deleteLastChar', () => {
  test('elimina el último número capturado', () => {
    expect(deleteLastChar('125')).toBe('12');
  });

  test('elimina un operador al final', () => {
    expect(deleteLastChar('8×')).toBe('8');
    expect(deleteLastChar('8÷')).toBe('8');
  });

  test('con un solo carácter deja la captura vacía', () => {
    expect(deleteLastChar('7')).toBe('');
  });

  test('con la captura vacía no hace nada', () => {
    expect(deleteLastChar('')).toBe('');
  });
});

describe('toggleSign (tecla ±, HU-04)', () => {
  test('vuelve negativo el único número', () => {
    expect(toggleSign('12')).toBe('−12');
  });

  test('regresa a positivo si ya era negativo', () => {
    expect(toggleSign('−12')).toBe('12');
  });

  test('solo cambia el número que se está capturando', () => {
    expect(toggleSign('5×3')).toBe('5×−3');
    expect(toggleSign('5×−3')).toBe('5×3');
  });

  test('no confunde una resta con un signo negativo', () => {
    expect(toggleSign('8−3')).toBe('8−−3');
  });

  test('con la captura vacía agrega el signo', () => {
    expect(toggleSign('')).toBe('−');
  });
});
