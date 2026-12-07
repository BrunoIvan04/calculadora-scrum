/**
 * Lógica de la calculadora.
 *
 * Evalúa expresiones capturadas por el usuario (por ejemplo "2+3×4")
 * respetando la jerarquía de operaciones (potencia, después × y ÷, al final + y −). Está separada de la interfaz
 * para poder probarla de forma independiente.
 */

export class CalculatorError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CalculatorError';
  }
}

// Mensajes de error que se muestran al usuario (HU-05).
export const DIVISION_BY_ZERO = 'No se puede dividir entre cero';
export const INCOMPLETE_OPERATION = 'Operación incompleta';
export const OUT_OF_RANGE = 'Resultado fuera de rango';

// Símbolos que se muestran en el teclado y su equivalente interno.
const OPERATOR_ALIASES = {
  '+': '+',
  '-': '-',
  '−': '-',
  '*': '*',
  '×': '*',
  'x': '*',
  '/': '/',
  '÷': '/',
  '^': '^',
};

const PRECEDENCE = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  '^': 3,
};

// HU-06: la potencia se asocia por la derecha (2^3^2 = 2^(3^2)).
const RIGHT_ASSOCIATIVE = ['^'];

export const OPERATORS = ['+', '-', '×', '÷', '^'];

export function isOperator(char) {
  return Object.prototype.hasOwnProperty.call(OPERATOR_ALIASES, char);
}

/**
 * Convierte la cadena capturada en una lista de tokens (números y operadores).
 */
export function tokenize(expression) {
  if (typeof expression !== 'string' || expression.trim() === '') {
    throw new CalculatorError('No hay ninguna operación para calcular');
  }

  const tokens = [];
  let current = '';

  for (const char of expression.replace(/\s+/g, '')) {
    const previous = tokens[tokens.length - 1];
    const startsNumber = current === '' && (tokens.length === 0 || typeof previous === 'string');

    if (/[0-9.]/.test(char)) {
      current += char;
    } else if (startsNumber && OPERATOR_ALIASES[char] === '-') {
      // HU-04: signo menos al inicio o después de otro operador → número negativo.
      current = '-';
    } else if (isOperator(char)) {
      if (current === '') {
        // Dos operadores seguidos (por ejemplo "5+×2").
        throw new CalculatorError(INCOMPLETE_OPERATION);
      }
      tokens.push(parseNumber(current));
      tokens.push(OPERATOR_ALIASES[char]);
      current = '';
    } else {
      throw new CalculatorError(`Carácter no válido: ${char}`);
    }
  }

  if (current === '') {
    // La operación termina en un operador (por ejemplo "5+").
    throw new CalculatorError(INCOMPLETE_OPERATION);
  }
  tokens.push(parseNumber(current));
  return tokens;
}

function parseNumber(text) {
  if (text === '-') {
    // Solo se capturó el signo, falta el número.
    throw new CalculatorError(INCOMPLETE_OPERATION);
  }
  const digits = text.replace(/^-/, '');
  if ((digits.match(/\./g) || []).length > 1 || digits === '.') {
    throw new CalculatorError(`Número inválido: ${text}`);
  }
  return Number(text);
}

function applyOperator(a, b, operator) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      if (b === 0) {
        throw new CalculatorError(DIVISION_BY_ZERO);
      }
      return a / b;
    case '^':
      return a ** b;
    default:
      throw new CalculatorError(`Operador desconocido: ${operator}`);
  }
}

// Máximo de cifras decimales que se muestran (HU-04, criterio de precisión).
export const MAX_DECIMALS = 5;

/**
 * SCRUM-32: redondea el resultado a MAX_DECIMALS cifras para ocultar el error
 * de punto flotante de JavaScript (0.1 + 0.2 = 0.30000000000000004).
 * También convierte -0 en 0.
 */
export function roundResult(value) {
  const rounded = Number(value.toFixed(MAX_DECIMALS));
  return Object.is(rounded, -0) ? 0 : rounded;
}

/**
 * Evalúa una expresión y regresa el resultado numérico.
 * Usa dos pilas (números y operadores) para respetar la jerarquía:
 * multiplicación y división antes que suma y resta.
 */
export function evaluate(expression) {
  const tokens = tokenize(expression);
  const values = [];
  const operators = [];

  const reduce = () => {
    const operator = operators.pop();
    const b = values.pop();
    const a = values.pop();
    values.push(applyOperator(a, b, operator));
  };

  for (const token of tokens) {
    if (typeof token === 'number') {
      values.push(token);
    } else {
      const shouldReduce = (top) =>
        RIGHT_ASSOCIATIVE.includes(token)
          ? PRECEDENCE[top] > PRECEDENCE[token]
          : PRECEDENCE[top] >= PRECEDENCE[token];

      while (operators.length > 0 && shouldReduce(operators[operators.length - 1])) {
        reduce();
      }
      operators.push(token);
    }
  }

  while (operators.length > 0) {
    reduce();
  }

  const result = values[0];
  if (!Number.isFinite(result)) {
    throw new CalculatorError(OUT_OF_RANGE);
  }
  return roundResult(result);
}
