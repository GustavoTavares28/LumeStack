/* Exercício 9 — Função para Validar Email

- Retorne “Email válido” se o texto contiver “@”.
- Caso contrário, retorne “Email inválido”.

*/

function validarEmail(email) {
    if (email.includes("@")) {
        return "Email válido"
    } else {
        return "Email inválido"
    }
}

let resultado = validarEmail("user@example.com")
console.log(resultado)