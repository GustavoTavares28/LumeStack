/* Exercício 15 — Função que Verifica se número é Par ou Ímpar

Receba um número e retorne:
- “Par” se número % 2 = 0
- “Ímpar” caso contrário
*/

function verificarParOuImpar(numero) {
  if (numero % 2 === 0) {
    return "Par"
  } else {
    return "Ímpar"
  }
}

let numero = 16
let resultado = verificarParOuImpar(numero)
console.log(`O número ${numero} é ${resultado}.`)