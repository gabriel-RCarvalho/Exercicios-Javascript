/**
 * Exercício 20 (médio): Slugify
 *
 * Implemente e slugify(s) que transforma a string em um slug:
 * - minúsculas
 * - sem acentos (remover diacríticos)
 * - espaços e separadores -> '-'
 * - somente [a-z0-9-]
 * - sem '--' (colapsar)
 * - sem '-' nas pontas
 *
 */

function slugify(s) {
  // FAÇA AQUI

  if (typeof s != "string") {
    throw new TypeError;
  }

  let sFinal = s.toLowerCase();

  let naoLetras = /[^a-z0-9-]+/g;
  let barrasCantos = /^-+|-+$/g;

  let a = /[ãâá]/g;
  let e = /[éê]/g;
  let i = /í/g;
  let o = /[ôó]/g;
  let u = /ú/g;
  let c = /ç/g;

  sFinal = sFinal.replace(a, "a");
  sFinal = sFinal.replace(e, "e");
  sFinal = sFinal.replace(i, "i");
  sFinal = sFinal.replace(o, "o");
  sFinal = sFinal.replace(u, "u");
  sFinal = sFinal.replace(c, "c");
  sFinal = sFinal.replace(naoLetras, "-");
  sFinal = sFinal.replace(/-+/g, "-");
  sFinal = sFinal.replace(barrasCantos, "");

  return sFinal;
}

module.exports = { slugify }
