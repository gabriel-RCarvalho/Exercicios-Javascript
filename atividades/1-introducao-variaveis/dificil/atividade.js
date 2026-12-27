/**
 * Exercício 3: Normalizador de cadastro
 * Recebe um objeto parcial { name?, email?, age? } e retorna um NOVO objeto:
 * - name: trim + capitalize de cada palavra; se vazio/ausente -> null
 * - email: trim + lowercase; se vazio/ausente -> null
 * - age: inteiro válido; caso contrário -> null
 *
 */

function normalizeUser(input) {
  // TODO: não mutar `input`; retorne um novo objeto
  // Dicas úteis (não obrigatório usar):

  const safe = (v) => (v == null ? '' : String(v));
  const toIntOrNull = (v) => { const n = Number(v); return Number.isInteger(n) ? n : null; };
  const capitalizeWords = (s) => s.trim().split(/\s+/).map(p => p[0]?.toUpperCase() + p.slice(1).toLowerCase()).join(' ');

  let info = new Object();

  let nome = capitalizeWords(safe(input.name));
  let email = safe(input.email);
  let idade = toIntOrNull(safe(input.age));

  if(email == ''){
    email = null;
    info.email = email;
  }
  else{
    info.email = email.toLowerCase();
  }

  if(nome == ''){
    nome = null;
  }
  info.name = nome;

  if(idade == 0 || idade == ''){
    idade = null;
    info.age = idade;
  }
  else{
    info.age = Number(idade);
  }

  return info;
}

module.exports={normalizeUser}