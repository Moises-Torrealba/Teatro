import Cl_mFamilia from "./Cl_mFamilia.js";
import Cl_vFamilia from "./Cl_vFamilia.js";
import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vTeatro {
    private _controlador: Cl_controlador | null = null;
    private vFamilia: Cl_vFamilia;
    private mFamilia: Cl_mFamilia | null = null;
    private salida: HTMLElement;

    constructor() {
        this.salida = document.getElementById("mainForm_Salida") as HTMLElement;

        this.vFamilia = new Cl_vFamilia();
    }
    set Controlador(controlador: Cl_controlador | null) {
        this._controlador = controlador;
        this.vFamilia.controlador = controlador;
    }
    get Controlador(): Cl_controlador | null {
        return this._controlador;
    }

    procesarFamilia(): Cl_mFamilia {
        this.mFamilia = new Cl_mFamilia({
            nombre: this.vFamilia.nombre,
            niños: this.vFamilia.niños,
            adultos: this.vFamilia.adultos});
            
        return this.mFamilia;
    }

    reporteFamilia({
        pagoTotal = 0,
        totalRecaudado = 0,
        nombre = ""

    }): void {
        if (!this.mFamilia) throw new Error("familia no encontrado");
        this.salida.innerHTML += ` La Familia ${this.mFamilia.nombre} Pago un Total de: $${pagoTotal} <br>
        <br> el teatro recaudo un total de: $${totalRecaudado} <br><br>`;
    }


}


