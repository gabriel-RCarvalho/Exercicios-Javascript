/**
 * Exercício 19 (fácil): Reverter string
 *
 * Implemente e reverse(s) que retorna s ao contrário.
 *
 * Regras:
 * - Aceite apenas string; caso contrário, lance TypeError.
 * - Considere Unicode: use Array.from para não “quebrar” caracteres compostos.
 *
 */

function reverse(s) {
  //FAÇA AQUI

  if (typeof s != "string") {

    throw new TypeError;
  }

  let rev = "";
  let lista = Array.from(s);


  for (let i = lista.length - 1; i >= 0; i--) {
    const element = lista[i];

    rev += element;
  }

  return rev;
}

module.exports = { reverse }
