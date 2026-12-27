/**
 * Exercício 17 (médio): Memoization simples
 *
 * Implemente e  memo(fn) que retorna uma função memoizada.
 *
 * Regras:
 * - fn deve ser uma função; caso contrário, lance TypeError.
 * - A chave do cache é JSON.stringify(args).
 * - Preserve o this de fn (use apply/call).
 * - Se JSON.stringify falhar (ex.: referência circular), faça fallback:
 *   opção didática: chame fn normalmente **sem** cache (não lance erro).
 *
 */

function memo(fn) {
  // FAÇA AQUI

  if (typeof fn != "function") {

    throw new TypeError;
  }

  let cache = {};

  return function (...args) {

    let chave;

    try {

      chave = JSON.stringify(args);
    }
    catch (erro) {

      return fn.apply(this, args);
    }

    if (Object.hasOwn(cache, chave)) {

      return cache[chave];
    }
    else {

      let resultado = fn.apply(this, args);
      cache[chave] = resultado;

      return resultado;
    }
  }
}

module.exports = { memo }