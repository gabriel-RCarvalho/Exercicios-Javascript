/**
 * Exercício 12 (difícil): Ordenação multi-critério
 *
 * Implemente e sortBy(items, ...criteria) que ordena uma **cópia**
 * do array de objetos usando vários critérios encadeados.
 *
 * Cada critério é um par: ["campo", "ascendente" ou "descendente"].
 *
 * Regras:
 * - Não modifique o array original (faça uma cópia antes de ordenar).
 * - Compare números numericamente; strings com localeCompare.
 * - Trate null/undefined de forma consistente: empurre para o **final**.
 * - Em empate, siga para o próximo critério; se todos empatarem, preserve ordem.
 *
 */

function sortBy(items, ...criteria) {
  //FAÇA AQUI

  let copia = [...items];

  copia.sort((a, b) => {
    for (const element of criteria) {

      if (a[element[0]] == null) {

        return 1;
      }

      if (b[element[0]] == null) {

        return -1;
      }

      if (element[1] === "ascendente") {

        if (typeof a[element[0]] == "number" && typeof b[element[0]] == "number") {

          if ((a[element[0]] - b[element[0]]) != 0) {

            return a[element[0]] - b[element[0]];
          }
        }
        else if (typeof a[element[0]] == "string" && typeof b[element[0]] == "string") {

          if (a[element[0]].localeCompare(b[element[0]]) != 0) {

            return a[element[0]].localeCompare(b[element[0]]);
          }
        }
      }

      if (element[1] === "descendente") {

        if (typeof a[element[0]] == "number" && typeof b[element[0]] == "number") {

          if ((b[element[0]] - a[element[0]]) != 0) {

            return b[element[0]] - a[element[0]];
          }
        }
        else if (typeof a[element[0]] == "string" && typeof b[element[0]] == "string") {

          if (b[element[0]].localeCompare(a[element[0]]) != 0) {

            return b[element[0]].localeCompare(a[element[0]]);
          }
        }
      }
    }

    return 0;
  });

  return copia;
}

module.exports = { sortBy };
