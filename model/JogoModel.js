export class JogoModel {

    constructor() {
        this.cenaAtual = 0;
        this.estudou = false;
        this.linguagemEscolhida = "";
        this.status = {
            felicidade: 100,
            descanso: 100,
            saude: 100
        };
    }

    estudar() {
        this.estudou = true;
        this.status.descanso -= 5;
        this.limitarStatus();
    }

    descansar() {
        this.estudou = false;
        this.status.felicidade += 10;
        this.status.descanso += 15;
        this.limitarStatus();
    }

    escolherLinguagem(linguagem) {
        this.linguagemEscolhida = linguagem;
    }

    avancarCena() {
        this.cenaAtual++;
    }

    limitarStatus() {
        this.status.felicidade =
            Math.max(0, Math.min(100, this.status.felicidade));
        this.status.descanso =
            Math.max(0, Math.min(100, this.status.descanso));
        this.status.saude =
            Math.max(0, Math.min(100, this.status.saude));
    }
}