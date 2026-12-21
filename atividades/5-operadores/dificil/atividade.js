/**
 * Exercício 15 (difícil): Avaliador de expressão (mini-parser)
 *
 * Avalie uma expressão **sem espaços** com números (inteiros/decimais),
 * operadores + - * / e parênteses. Não use `eval`/`Function`.
 *
 * Regras:
 * - Respeite precedência: parênteses > * / > + -
 * - Divisão por zero deve lançar Error.
 * - Se a expressão for inválida (tokens ruins, parênteses desbalanceados), lance Error.
 *
 */

function evalExpr(expr) {
  // TODO: implemente
  // Sugestão de roteiro (Shunting-Yard):
  //
  // 1) tokenize(expr): transforma em tokens {type: 'num'|'op'|'(' | ')', value: string}
  //    - números: sequência de dígitos com opcional um '.' (ex.: "12", "3.5")
  //    - operadores: + - * /
  //    - parênteses: ( )
  //    - se encontrar algo inválido -> throw Error
  //
  // 2) toRPN(tokens): converte p/ RPN usando Shunting-Yard
  //    - pilha de operadores; respeite precedência/associatividade
  //
  // 3) evalRPN(rpn): percorre tokens, empilha números; ao ver operador,
  //    desempilha dois operandos, aplica e empilha o resultado.
  //    - em divisão, se divisor === 0 -> throw Error
  //
  // 4) no fim, a pilha deve conter um único número (resultado); caso contrário -> Error

  if (expr.length == 0) {
    throw new Error;
  }

  let tokens = tokenize(expr);
  let posfixa = toRPN(tokens);

  return evalRPN(posfixa);
}

/* ======= Opcional: esboços de helpers para orientar a implementação ======= */


function prioridade(token) {
  if (token === '+' || token === '-') {
    return 1;
  }

  if (token === '*' || token === '/') {
    return 2;
  }

  return 0;
}

function tokenize(expressao) {
  let fila = [];

  for (let i = 0; i < expressao.length; i++) {
    let token = expressao[i];

    if (token == '0' || token == '1' || token == '2' || token == '3' || token == '4' || token == '5' || token == '6'
      || token == '7' || token == '8' || token == '9') {

      let numero = '';
      let j = i;

      while (j < expressao.length && ((expressao[j] == '0' || expressao[j] == '1' || expressao[j] == '2' || expressao[j] == '3' || expressao[j] == '4' ||
        expressao[j] == '5' || expressao[j] == '6' || expressao[j] == '7' || expressao[j] == '8' || expressao[j] == '9') || expressao[j] === '.')) {

        numero += expressao[j];
        j++;
      }

      fila.push(Number(numero));
      i = j - 1;
    }

    else if (token == '+' || token == '-' || token == '*' || token == '/' || token == '(' || token == ')') {
      fila.push(token);
    }

    else {
      throw new Error();
    }
  }

  return fila;
}

function toRPN(tokens) {
  let pilha = [];
  let fila = [];
  let retirar;

  for (const token of tokens) {

    if (typeof token == 'number') {

      fila.push(token);
    }
    else if (token == '(') {

      pilha.push(token);
    }
    else if (token == ')') {

      while (pilha.length > 0 && pilha[pilha.length - 1] != '(') {

        retirar = pilha.pop();
        fila.push(retirar);
      }

      if (pilha.length == 0) {
        throw new Error();
      }

      pilha.pop();
    }
    else {

      let topoPilha = pilha[pilha.length - 1];

      while (pilha.length > 0 && topoPilha != '(' && prioridade(token) <= prioridade(topoPilha)) {

        retirar = pilha.pop();
        fila.push(retirar);

        topoPilha = pilha[pilha.length - 1];
      }

      pilha.push(token);
    }
  }

  // Desempilha os operadores restantes
  while (pilha.length > 0) {

    retirar = pilha.pop();
    fila.push(retirar);
  }

  return fila;
}

// 3. Avalia a expressão pós-fixa
function evalRPN(tokens) {
  let pilha = [];

  for (const token of tokens) {

    if (typeof token === 'number') {

      pilha.push(token);
    }
    else {

      let b = pilha.pop();
      let a = pilha.pop();

      if (token == '+') {
        pilha.push(a + b);
      }

      else if (token == '-') {
        pilha.push(a - b);
      }

      else if (token == '*') {
        pilha.push(a * b);
      }

      else if (token == '/') {

        if (b == 0) {
          throw new Error;
        }

        pilha.push(a / b);
      }
    }
  }

  if (pilha.length != 1 || Number.isNaN(pilha[0])) {
    throw new Error();
  }
  return pilha[0];
}

module.exports = { evalExpr }
