import { JogoModel } from "./model/JogoModel.js";
import { JogoView } from "./view/JogoView.js";
import { JogoController } from "./controller/JogoController.js";

const model =
    new JogoModel();

const view =
    new JogoView();

const controller =
    new JogoController(
        model,
        view
    );

controller.iniciar();

document.addEventListener(
    "keydown",
    (e) => {

        if (e.key === "Enter") {

            controller.avancarCena();
        }
    }
);