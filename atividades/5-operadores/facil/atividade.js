/**
 * Exercício 13 (fácil): Calculadora básica
 *
 * Implemente e **exporte** calc(a, b, op) onde `op` ∈ "+", "-", "*", "/".
 * Regras:
 * - Converta `a` e `b` com Number(...); se virar NaN, lance TypeError.
 * - Se `op === "/" && b === 0`, retorne null (não lance erro).
 * - Para as quatro operações, retorne um **number** com o resultado.
 *
 * quando `a` ou `b` não forem numéricos lançe TypeError
 */

function calc(a, b, op) {
  //FAÇA AQUI

  a = Number(a);
  b = Number(b);

  if (Number.isNaN(a) || Number.isNaN(b) || typeof a != "number" || typeof b != "number") {

    throw new TypeError;
  }

  if (op === "/" && b === 0) {
    return null;
  }

  if (op == "+") {

    return a + b;
  }
  else if (op == "-") {

    return a - b;
  }
  else if (op == "*") {

    return a * b;
  }
  else if (op == "/") {

    return a / b;
  }
}

module.exports = { calc }
