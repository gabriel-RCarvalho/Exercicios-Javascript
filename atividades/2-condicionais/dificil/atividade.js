/**
 * Exercício (difícil): Validador de senha
 *
 * Implemente validatePassword(pwd) que retorna:
 *   { valid: boolean, reasons: string[] }
 *
 * Regras:
 * - Aceite apenas string; caso contrário, lance TypeError.
 * - Tamanho mínimo: 8
 * - Pelo menos 1 minúscula [a-z]
 * - Pelo menos 1 maiúscula [A-Z]
 * - Pelo menos 1 dígito [0-9]
 * - Pelo menos 1 especial do conjunto:
 *   ! @ # $ % ^ & * ( ) - _ + = [ ] { } ; : ' " , . < > / ? \ |
 * - Sem espaços em branco (/\s/)
 *
 * possiveis valores do array de reasons:
 *  - "min_length"
 *  - "missing_lowercase"
 *  - "missing_uppercase"
 *  - "missing_digit"
 *  - "missing_special"
 *  - "has_whitespace"
 *
 * Se não houver reasons, coloque reasons:null
 */
function validatePassword(pwd) {


  if (typeof pwd !== "string") {
    throw new TypeError();
  }

  let res = new Object();
  res.valid = true;
  res.reasons = [];

  let tamanho = pwd.length;
  let maiuscula = /[A-Z]/.test(pwd);
  let minuscula = /[a-z]/.test(pwd);
  let numero = /[0-9]/.test(pwd);
  let especial = /[^a-zA-Z0-9 ]/.test(pwd);
  let espaco = /\s/.test(pwd);


  if (tamanho < 8) {

    res.valid = false;
    res.reasons.push("min_length");
  }

  if (minuscula == false) {

    res.valid = false;
    res.reasons.push("missing_lowercase");
  }

  if (maiuscula == false) {

    res.valid = false;
    res.reasons.push("missing_uppercase");
  }

  if (numero == false) {

    res.valid = false;
    res.reasons.push("missing_digit");
  }

  if (especial == false) {

    res.valid = false;
    res.reasons.push("missing_special");
  }

  if (espaco == true) {

    res.valid = false;
    res.reasons.push("has_whitespace");
  }

  if (res.reasons.length == 0) {
    res.reasons = null;
  }

  return res;
}

module.exports = { validatePassword }
