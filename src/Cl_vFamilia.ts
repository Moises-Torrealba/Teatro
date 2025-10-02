import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vFamilia {
    public controlador: Cl_controlador | null = null;
    private inNombre: HTMLInputElement;
    private inNiños: HTMLInputElement
    private inAdultos: HTMLInputElement;
    public btProcesar: HTMLElement;


    constructor() {
        this.inNombre = document.getElementById("familiaForm_inNombre") as HTMLInputElement;
        this.inNiños = document.getElementById("familiaForm_inNiños") as HTMLInputElement;
        this.inAdultos = document.getElementById("familiaForm_inAdultos") as HTMLInputElement;
        this.btProcesar = document.getElementById("mainForm_btProcesar") as HTMLElement;
    
        if ( !this.inNombre || !this.inNiños || !this.inAdultos ) throw new Error("Elementos no encontrados");
              
        this.btProcesar.onclick = () => {
            if (! this.controlador ) throw new Error("Controlador no asignado");
            this.controlador.procesarFamilia();
        }
    }

    get nombre(): string {
        if (!this.inNombre) throw new Error("Elemento no encontrado");
        return this.inNombre.value;}
    get niños(): number {
        if (!this.inNiños) throw new Error("Elemento no encontrado");
        return this.inNiños.valueAsNumber;
    }
    get adultos(): number {
        if (!this.inAdultos) throw new Error("Elemento no encontrado");
        return this.inAdultos.valueAsNumber;
    }
}