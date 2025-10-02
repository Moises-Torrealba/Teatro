import Cl_mFamilia from "./Cl_mFamilia.js";

export default class Cl_mTeatro {
    private acTotal: number;

    constructor() {
        this.acTotal = 0;
    }

    procesarFamilia(familia: Cl_mFamilia) {
        this.acTotal += familia.pagoTotal();
    }
    public totalRecaudado(): number {
        return this.acTotal;
    }

}