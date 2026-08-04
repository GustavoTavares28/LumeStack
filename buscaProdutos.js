/* Exercício 6 — Simular Busca de Produto

Use a lista:
["camiseta", "notebook", "mouse", "cadeira"]

Peça um nome e retorne:

- “Produto encontrado”
- “Produto não encontrado”

*/

let produtos = ["camiseta", "notebook", "mouse", "cadeira"]

let produtoBuscado = "camisa"

if (produtos.includes(produtoBuscado)) {
    console.log("Produto encontrado")
} else {
    console.log("Produto não encontrado")
}