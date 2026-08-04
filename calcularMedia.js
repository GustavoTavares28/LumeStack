/* Exercício 8 — Criar Função: Calcular Média

Crie uma função que recebe 3 números e retorna a média.
*/

function calcularMedia(num1, num2, num3) {
    let media = (num1 + num2 + num3) / 3
    return media
}

let resultado = calcularMedia(7, 8, 9)
console.log(`A média é: ${resultado}`)