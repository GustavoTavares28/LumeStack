/* Exercício 14 — Contar Vogais em uma Frase

Receba uma frase e conte quantas vogais existem (a, e, i, o, u).

Retorne, por exemplo:

- "A frase contém 12 vogais."

*/

let frase = "Exemplo de frase para contar vogais";
let contadorVogais = 0;

for (let i = 0; i < frase.length; i++) {
  let letra = frase[i].toLowerCase();

  if (
    letra === "a" ||
    letra === "e" ||
    letra === "i" ||
    letra === "o" ||
    letra === "u"
  ) {
    contadorVogais++;
  }
}

console.log(`A frase contém ${contadorVogais} vogais.`);