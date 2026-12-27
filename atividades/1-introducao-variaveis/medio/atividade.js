/**
 * Exercício 2 : Conversor de temperaturas
 * Implemente as funções abaixo retornando number com 2 casas decimais.
 * Entrada pode ser string ou number; se inválida, lance TypeError.
 */

/**
 * Converte Fahrenheit -> Celsius
 * Fórmula: C = (F - 32) * 5/9
 */

function toCelsius(f) {
  // FAÇA AQUI

  try {

    f = Number(f);
    let celsius = (f - 32) * 5/9;
    return celsius;
    
  } catch (error) {
    
    return error;
  }
}

/**
 * Converte Celsius -> Fahrenheit
 * Fórmula: F = C * 9/5 + 32
 */
function toFahrenheit(c) {
  // FAÇA AQUI

    try {

    c = Number(c);
    let fah = c * 9/5 + 32;
    return fah;
    
  } catch (error) {
    
    return error;
  }
}

module.exports={toCelsius, toFahrenheit};