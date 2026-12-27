/**
 * Exercício 11 (médio): Agrupar por chave
 *
 * Implemente groupBy(items, key) que agrupa um array de objetos
 * em um objeto do tipo { [valorDeKey]: Item[] }.
 *
 * Regras:
 * - items: array de objetos.
 * - key: string com o nome da propriedade a agrupar.
 * - A chave do resultado deve ser String(valorDaPropriedade).
 * - Itens com valor undefined/null para a chave geram chaves "undefined"/"null".
 * - Não mutar items; retorne um **novo objeto** de agrupamento.
 *
 */

function groupBy(items, key) {
  //FAÇA AQUI

  let obj = new Object();
  let chaves = [];


  for (const element of items) {

    if(element[key] === null){

      chaves.push("null");
    }
    else if(element[key] === undefined){

      chaves.push("undefined");
    }
    else {

      chaves.push(element[key]);
    }
  }

  for (const chave of chaves) {
    
    obj[chave] = [];

    for (const element of items) {
      
      if ((element[key] === null && chave == "null") || (element[key] === undefined && chave == "undefined")) {
        
        obj[chave].push(element);
      }
      else if(element[key] == chave){
        
        obj[chave].push(element);
      }
    }
  }

  return obj;
}

module.exports={groupBy}
