import Cl_mTeatro from "./Cl_mTeatro.js";
import Cl_vTeatro from "./Cl_vTeatro.js";

export default class Cl_controlador {
    private modelo: Cl_mTeatro;
    private vista: Cl_vTeatro;

    constructor(modelo: Cl_mTeatro, vista: Cl_vTeatro) {
        this.modelo = modelo;
        this.vista = vista;
    }

    procesarFamilia() {
        this.modelo.procesarFamilia(this.vista.procesarFamilia());
        this.vista.reporteFamilia({
            nombre: this.vista.procesarFamilia().nombre,
            pagoTotal: this.vista.procesarFamilia().pagoTotal(),
            totalRecaudado: this.modelo.totalRecaudado()
        });
    }
}