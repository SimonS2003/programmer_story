export class JogoView {

    constructor() {
        this.imagemCena =
            document.getElementById("imagemCena");
        this.texto =
            document.getElementById("texto");
        this.escolhas =
            document.getElementById("escolhas");
    }

    mostrarImagem(caminho) {
        this.imagemCena.src = caminho;
    }

    mostrarTexto(texto) {
        this.texto.textContent = texto;
    }

    limparEscolhas() {
        this.escolhas.innerHTML = "";
    }

    atualizarStatus(status) {
        document.getElementById("felicidade")
            .textContent = status.felicidade;
        document.getElementById("descanso")
            .textContent = status.descanso;
        document.getElementById("saude")
            .textContent = status.saude;
    }

    criarBotao(texto, callback) {
        const botao =
            document.createElement("button");
        botao.textContent = texto;
        botao.onclick = callback;
        this.escolhas.appendChild(botao);
    }
}