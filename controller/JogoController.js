import { cenas } from "../model/cenas.js";

export class JogoController {

    constructor(model, view) {

        this.model = model;
        this.view = view;
    }

    iniciar() {

        this.atualizarTela();
    }

    atualizarTela() {
        const cena =
            cenas[this.model.cenaAtual];
            
        this.view.limparEscolhas();

        this.view.mostrarImagem(
            cena.imagem
        );

        this.view.mostrarTexto(
            this.obterTextoCena()
        );

        this.view.atualizarStatus(
            this.model.status
        );

        if (cena.escolhaEstudo) {
            this.mostrarEscolhaEstudo();
        }

        if (cena.escolhaLinguagem) {
            this.mostrarEscolhaLinguagem();
        }
    }

    obterTextoCena() {

        if (this.model.cenaAtual === 3) {

            if (this.model.estudou) {

                return `Quando as aulas começam, Eduardo já possui uma base em ${this.model.linguagemEscolhida} e se sente mais confiante.`;

            }

            return "Quando as aulas começam, Eduardo percebe que precisará aprender programação do zero.";
        }

        if (this.model.cenaAtual === 4) {

            if (this.model.estudou) {

                return "Na primeira aula de programação, Eduardo reconhece vários conceitos e acompanha a matéria com facilidade.";

            }

            return "Na primeira aula de programação, Eduardo encontra dificuldades, mas decide estudar bastante para evoluir.";
        }

        return cenas[this.model.cenaAtual].texto;
    }

    mostrarEscolhaEstudo() {

        this.view.criarBotao(
            "📚 Estudar Programação",
            () => this.escolherEstudar()
        );

        this.view.criarBotao(
            "🏖️ Aproveitar as Férias",
            () => this.escolherDescansar()
        );
    }

    mostrarEscolhaLinguagem() {

        this.view.criarBotao(
            "🐍 Python",
            () => this.escolherLinguagem("Python")
        );

        this.view.criarBotao(
            "⚡ JavaScript",
            () => this.escolherLinguagem("JavaScript")
        );
    }

    escolherEstudar() {

        this.model.estudar();

        cenas.splice(2, 0, {
            imagem: "assets/rua.jpg",
            texto: "Eduardo decide estudar programação durante as férias. Agora ele precisa escolher uma linguagem.",
            escolhaLinguagem: true
        });

        this.model.avancarCena();

        this.atualizarTela();
    }

    escolherDescansar() {

        this.model.descansar();

        this.model.avancarCena();

        this.atualizarTela();
    }

    escolherLinguagem(linguagem) {

        this.model.escolherLinguagem(
            linguagem
        );

        this.model.avancarCena();

        this.atualizarTela();
    }

    avancarCena() {

        if (
            this.model.cenaAtual <
            cenas.length - 1
        ) {

            this.model.avancarCena();

            this.atualizarTela();
        }
    }
}