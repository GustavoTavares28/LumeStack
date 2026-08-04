/* Exercício 13 — Verificar se o Número é Primo

Receba um número e retorne:

- "É primo" se só for divisível por 1 e por ele mesmo.
- "Não é primo" caso contrário.

*/

let numero = 17
let primo = true

if (numero <= 1) {
  primo = false
} else {
  for (let i = 2; i < numero; i++) {
    if (numero % i === 0) {
      primo = false
      break;
    }
  }
}

if (primo) {
  console.log("É primo");
} else {
  console.log("Não é primo");
}