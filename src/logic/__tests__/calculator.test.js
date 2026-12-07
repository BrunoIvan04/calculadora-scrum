import {
  evaluate,
  tokenize,
  CalculatorError,
  DIVISION_BY_ZERO,
  INCOMPLETE_OPERATION,
  OUT_OF_RANGE,
} from '../calculator';

describe('operaciones básicas', () => {
  test('suma dos números', () => {
    expect(evaluate('8+2')).toBe(10);
  });

  test('resta dos números', () => {
    expect(evaluate('8-2')).toBe(6);
  });

  test('multiplica dos números', () => {
    expect(evaluate('8×2')).toBe(16);
    expect(evaluate('8*2')).toBe(16);
  });

  test('divide dos números', () => {
    expect(evaluate('8÷2')).toBe(4);
    expect(evaluate('8/2')).toBe(4);
  });

  test('resta que da resultado negativo', () => {
    expect(evaluate('2-8')).toBe(-6);
  });
});

describe('jerarquía de operaciones', () => {
  test('multiplica antes de sumar', () => {
    expect(evaluate('2+3×4')).toBe(14);
  });

  test('divide antes de restar', () => {
    expect(evaluate('10-6÷2')).toBe(7);
  });

  test('operaciones del mismo nivel se resuelven de izquierda a derecha', () => {
    expect(evaluate('10-4-3')).toBe(3);
    expect(evaluate('100÷10÷2')).toBe(5);
  });

  test('expresión larga con varios operadores', () => {
    expect(evaluate('5+6×2-8÷4')).toBe(15);
  });
});

describe('errores', () => {
  test('división entre cero', () => {
    expect(() => evaluate('5÷0')).toThrow('No se puede dividir entre cero');
  });

  test('operación vacía', () => {
    expect(() => evaluate('')).toThrow(CalculatorError);
  });

  test('operación que termina en operador', () => {
    expect(() => evaluate('5+')).toThrow(CalculatorError);
  });

  test('dos operadores seguidos', () => {
    expect(() => evaluate('5+×2')).toThrow(CalculatorError);
  });

  test('carácter no válido', () => {
    expect(() => evaluate('5+a')).toThrow(CalculatorError);
  });
});

// HU-04 (SCRUM-8): escenarios Gherkin de decimales y negativos.
describe('HU-04 · decimales y negativos', () => {
  test('Escenario: Suma de números decimales → 2.5+1.25 = 3.75', () => {
    expect(evaluate('2.5+1.25')).toBe(3.75);
  });

  test('Escenario: Operación con números negativos → -5+3 = -2', () => {
    expect(evaluate('-5+3')).toBe(-2);
    expect(evaluate('−5+3')).toBe(-2);
  });

  test('negativo después de un operador', () => {
    expect(evaluate('5×-3')).toBe(-15);
    expect(evaluate('10÷−4')).toBe(-2.5);
    expect(evaluate('5--3')).toBe(8);
  });

  test('decimales sin cero inicial', () => {
    expect(evaluate('.5+.25')).toBe(0.75);
  });

  test('un signo menos sin número es una operación incompleta', () => {
    expect(() => evaluate('-')).toThrow(INCOMPLETE_OPERATION);
    expect(() => evaluate('5×-')).toThrow(INCOMPLETE_OPERATION);
  });

  test('número con dos puntos decimales es inválido', () => {
    expect(() => evaluate('-1.2.3+1')).toThrow(CalculatorError);
  });
});

// SCRUM-32 (bug): los resultados decimales se redondean a cinco cifras.
describe('SCRUM-32 · precisión de decimales', () => {
  test('0.1+0.2 = 0.3', () => {
    expect(evaluate('0.1+0.2')).toBe(0.3);
  });

  test('1.1×3 = 3.3 y 0.3−0.1 = 0.2', () => {
    expect(evaluate('1.1×3')).toBe(3.3);
    expect(evaluate('0.3−0.1')).toBe(0.2);
  });

  test('máximo cinco cifras decimales', () => {
    expect(evaluate('2÷3')).toBe(0.66667);
    expect(evaluate('-1÷3')).toBe(-0.33333);
  });
});

// HU-06 (SCRUM-10): escenarios Gherkin de potencias.
describe('HU-06 · potencias', () => {
  test('Escenario: Cálculo de una potencia → 2^3 = 8', () => {
    expect(evaluate('2^3')).toBe(8);
  });

  test('Escenario: Potencia combinada con suma → 2+3^2 = 11', () => {
    expect(evaluate('2+3^2')).toBe(11);
  });

  test('la potencia va antes que la multiplicación', () => {
    expect(evaluate('2×3^2')).toBe(18);
  });

  test('se asocia por la derecha: 2^3^2 = 512', () => {
    expect(evaluate('2^3^2')).toBe(512);
  });

  test('exponente negativo y base decimal', () => {
    expect(evaluate('2^-2')).toBe(0.25);
    expect(evaluate('1.5^2')).toBe(2.25);
  });

  test('potencia demasiado grande → "Resultado fuera de rango"', () => {
    expect(() => evaluate('10^400')).toThrow(OUT_OF_RANGE);
  });

  test('potencia incompleta → "Operación incompleta"', () => {
    expect(() => evaluate('2^')).toThrow(INCOMPLETE_OPERATION);
  });
});

// HU-05 (SCRUM-9): escenarios Gherkin de mensajes de error.
describe('HU-05 · mensajes de error claros', () => {
  test('Escenario: División entre cero → "No se puede dividir entre cero"', () => {
    expect(() => evaluate('8/0')).toThrow(DIVISION_BY_ZERO);
    expect(() => evaluate('8÷0')).toThrow(DIVISION_BY_ZERO);
  });

  test('Escenario: Expresión incompleta → "Operación incompleta"', () => {
    expect(() => evaluate('5+')).toThrow(INCOMPLETE_OPERATION);
  });

  test('dos operadores seguidos también es una operación incompleta', () => {
    expect(() => evaluate('5+×2')).toThrow(INCOMPLETE_OPERATION);
  });

  test('un resultado infinito muestra "Resultado fuera de rango"', () => {
    expect(() => evaluate('9'.repeat(200) + '×' + '9'.repeat(200))).toThrow(OUT_OF_RANGE);
  });

  test('después de un error se puede volver a calcular', () => {
    expect(() => evaluate('8/0')).toThrow(CalculatorError);
    expect(evaluate('8/2')).toBe(4);
  });
});

describe('tokenize', () => {
  test('separa números y operadores', () => {
    expect(tokenize('12+3×4')).toEqual([12, '+', 3, '*', 4]);
  });

  test('reconoce negativos y potencias', () => {
    expect(tokenize('-2^3')).toEqual([-2, '^', 3]);
  });
});
