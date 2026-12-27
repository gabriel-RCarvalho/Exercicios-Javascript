/**
 * Exercício 16 (fácil): Soma parcial (closure)
 *
 * Implemente e add(a) que retorna uma função b => a + b.
 *
 * Regras:
 * - a e b podem ser number ou string numérica; converta com Number(...).
 * - Se a conversão de a ou b resultar em NaN, lance TypeError.
 * - Retorne sempre um number.
 *
 * Dica:
 * - Use closure para capturar A já validado.
 *
 */

//tirei o export
function add(a) {
  // FAÇA AQUI


  if (a == null) {
    throw new TypeError;
  }

  a = Number(a);

  if (Number.isNaN(a)) {
    throw new TypeError;
  }

  return function somar(b) {

    if (b == null) {
      throw new TypeError;
    }

    b = Number(b);

    if (Number.isNaN(b)) {
      throw new TypeError;
    }

    return a + b;
  }
}

module.exports = { add }
