/**
 * Exercício 5 (médio): Tarifa de energia (faixas progressivas)
 *
 * Calcule o valor da conta com as faixas:
 * - 0 a 100 kWh      -> R$ 0.50 por kWh
 * - 101 a 200 kWh    -> R$ 0.75 por kWh (apenas o excedente acima de 100)
 * - acima de 200 kWh -> R$ 1.20 por kWh (apenas o excedente acima de 200)
 *
 * Regras:
 * - kwh pode ser number ou string numérica.
 * - kwh < 0 -> RangeError.
 * - Não numérico -> TypeError.
 * - Retorne number com 2 casas decimais (use Number(total.toFixed(2))).
 *
 */

function energyBill(kwh) {
  // FAÇA AQUI

    kwh = Number(kwh);

    if(Number.isNaN(kwh)){
    throw new TypeError();
  }

  if(kwh < 0){
    throw new RangeError();
  }

  let total = 0;
  let aux;

  while (kwh > 0) {
    

    if(kwh > 200){

      aux = kwh - 200;
      total += (aux * 1.2);

      kwh = kwh - aux;
    }

    if(kwh > 100 && kwh <= 200){
      
      aux = kwh - 100;
      total += (aux * 0.75);

      kwh = kwh - aux;
    }

    if(kwh <= 100){
      
      total += (kwh * 0.5);

      kwh = 0;
    }
  }

  return total;
}

module.exports={energyBill}
