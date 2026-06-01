const nota1 = 7.5;
const nota2 = 8.0;
const nota3 = 6.0;

const media = (nota1 + nota2 + nota3) / 3;

console.log(`A média final do aluno é: ${media.toFixed(1)}`);

if (media >= 7.0) {
    console.log("Status: Aprovado");
} else if (media >= 5.0) {
    console.log("Status: Se Liga");
} else {
    console.log("Status: Reprovado");
}
