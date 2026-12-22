/**
 * Exercício 18 (difícil): Compose
 *
 * Implemente e compose(...fns) que retorna uma nova função.
 * Ao chamar compose(f, g, h)(x) => f(g(h(x))).
 *
 * Regras:
 * - Ordem: da direita para a esquerda.
 * - Preserve o this: todas as funções devem executar com o mesmo this da composta.
 * - Aridade: repasse **todos os argumentos** apenas para a **última** função;
 *   as anteriores recebem **um único valor** (o acumulado).
 * - Se nenhuma função for passada, retorne identidade: (...args) => args[0].
 * - Valide opcionalmente que todos os elementos em fns são funções (TypeError se não).
 *
 */

function compose(...fns) {
  // FAÇA AQUI

  for (const element of fns) {

    if (typeof element != "function") {

      throw new TypeError;
    }
  }

  if (fns.length === 0) {
    return (...args) => args[0];
  }

  return function (...args) {

    let res = fns[fns.length - 1].apply(this, args);

    for (let i = fns.length - 2; i >= 0; i--) {
      res = fns[i].call(this, res);
    }
    return res;
  }
}

module.exports = { compose }