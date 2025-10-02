import Cl_controlador from "./Cl_controlador.js";
import Cl_mTeatro from "./Cl_mTeatro.js";
import Cl_vTeatro from "./Cl_vTeatro.js";

export default class Cl_principal {

    constructor() {
        let modelo = new Cl_mTeatro();
        let vista = new Cl_vTeatro();
        let controlador = new Cl_controlador(modelo, vista);
        vista.Controlador = controlador;
    }
}