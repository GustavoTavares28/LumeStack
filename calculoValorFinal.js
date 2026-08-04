/* Exercício 4 — Calculando Valor Final de

Compra e Some os valores: 50, 30 e 20.
Depois aplique 10% de desconto e mostre o valor final.

*/

let valor1 = 50
let valor2 = 30
let valor3 = 20

let valorTotal = valor1 + valor2 + valor3
let desconto = valorTotal * 0.10 
let valorFinal = valorTotal - desconto

console.log(`Valor final da compra: ${valorFinal}`)