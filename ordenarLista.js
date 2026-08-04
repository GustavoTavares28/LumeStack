/* Exercício 11 — Ordenar Lista de Preços

Ordene em ordem crescente: [35, 10, 90, 22, 5]

*/

const listaDePrecos = [35, 10, 90, 22, 5]

const listaOrdenada = listaDePrecos.sort((a, b) => a - b)
console.log(listaOrdenada)