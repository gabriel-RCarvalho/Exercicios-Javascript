/**
 * Exercício 21 (difícil): Extrair e-mails
 *
 * Implemente e  extractEmails(text) que retorna **array de e-mails únicos**
 * encontrados no texto, normalizados para minúsculas.
 *
 * Regras:
 * - text deve ser string; senão, TypeError.
 * - Use regex para e-mails comuns (não precisa cobrir RFC completa).
 * - Remova pontuação final acidental (.,;:) grudada ao match.
 * - Retorne apenas valores **únicos**, preservando a ordem de aparição.
 *
 */

function extractEmails(text) {
  // FAÇA AQUI

  if (typeof text != "string") {
    throw new TypeError;
  }

  let filtro = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]+/g;
  let pontos = /[.,;:]+$/g;

  let emails = text.match(filtro);

  if (emails == null) {
    return [];
  }

  for (let i = 0; i < emails.length; i++) {
    const element = emails[i];

    emails[i] = element.toLowerCase();
    emails[i] = emails[i].replace(pontos, "");
  }

  let emailsUnicos = [];

  for (let i = 0; i < emails.length; i++) {

    if (!emailsUnicos.includes(emails[i])) {
      emailsUnicos.push(emails[i]);
    }

  }

  return emailsUnicos;
}

module.exports = { extractEmails }
