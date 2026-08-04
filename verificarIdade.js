/* Exercício 3 — Verificar Idade para Cadastro

Receba uma idade e retorne:

- ≥ 18 → “Cadastro aprovado”
- 13–17 → “Cadastro permitido com responsável”
- < 13 → “Cadastro não permitido” 

*/

var idade = 15

if (idade >= 18) {
    console.log("Cadastro aprovado")
} else if (idade >= 13) {
    console.log("Cadastro permitido com responsável")
} else {
    console.log("Cadastro não permitido")
}
