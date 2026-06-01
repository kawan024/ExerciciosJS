const convidados = ["Ana", "Carlos", "Beatriz", "Daniel", "Emília"];
const nomeParaVerificar = "Beatriz";

if (convidados.includes(nomeParaVerificar)) {
    console.log("Pode entrar, você é convidado VIP!");
} else {
    console.log("Desculpe, seu nome não está na lista.");
}
