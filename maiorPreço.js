/* Exercício 7 — Encontrar o Maior Preço

Dado: [10, 50, 30, 80, 20]
- Mostre qual é o maior valor.

*/

let precos = [10, 50, 30, 80, 20]
let maiorPreco = precos[0]

for (let i = 1; i < precos.length; i++) {
    if (precos[i] > maiorPreco) {
        maiorPreco = precos[i]
    }
}

console.log(`O maior preço é: ${maiorPreco}`)   