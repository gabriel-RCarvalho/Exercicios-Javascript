/**
 * Exercício 14 (médio): Comparador de versões (semver simples)
 *
 * Compare strings como "1.10.2" e retorne:
 *  -1 se a < b
 *   0 se a == b
 *   1 se a > b
 *
 * Regras:
 * - Quebre pelas "." e compare **como números**.
 * - Partes faltantes contam como 0 ("1.2" ≡ "1.2.0").
 * - Se alguma parte NÃO for inteiro não negativo, lance TypeError.
 * quando alguma parte não é número inteiro ≥ 0
 */
function compareSemver(a, b) {
  // FAÇA AQUI

  let partesA = a.split(".");
  let partesB = b.split(".");

  let initA = partesA[0];
  let meioA = partesA[1];
  let fimA = partesA[2];

  let initB = partesB[0];
  let meioB = partesB[1];
  let fimB = partesB[2];

  if (initA == "" || initB == "" || meioA == "" || meioB == "" || fimA == "" || fimB == "") {

    throw new TypeError;
  }

  if (initA == undefined) {
    partesA[0] = 0;
  }

  if (initB == undefined) {
    partesB[0] = 0;
  }

  if (meioA == undefined) {
    partesA[1] = 0;
  }

  if (meioB == undefined) {
    partesB[1] = 0;
  }

  if (fimA == undefined) {
    partesA[2] = 0;
  }

  if (fimB == undefined) {
    partesB[2] = 0;
  }

  initA = Number(partesA[0]);
  meioA = Number(partesA[1]);
  fimA = Number(partesA[2]);

  initB = Number(partesB[0]);
  meioB = Number(partesB[1]);
  fimB = Number(partesB[2]);

  if ((Number.isNaN(initA) || initA < 0) || (Number.isNaN(initB) || initB < 0) || (Number.isNaN(meioA) || meioA < 0) ||
    (Number.isNaN(meioB) || meioB < 0) || (Number.isNaN(fimA) || fimA < 0) || (Number.isNaN(fimB) || fimB < 0)) {
    throw new TypeError;
  }


  if ((initA > initB) || (initA == initB && meioA > meioB) || (initA == initB && meioA == meioB && fimA > fimB)) {
    return 1;
  }
  else if ((initA < initB) || (initA == initB && meioA < meioB) || (initA == initB && meioA == meioB && fimA < fimB)) {
    return -1;
  }
  else {
    return 0;
  }
}

module.exports = { compareSemver }