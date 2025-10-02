export default class Cl_mFamilia {
    private _nombre: string = "";
    private _niños: number = 0;
    private _adultos: number = 0;

constructor({nombre = "", niños = 0, adultos = 0}) {
        this.nombre = nombre;
        this.niños = niños;
        this.adultos = adultos;
    }
    public pagoAdultos(): number {
        return this._adultos * 10;
    }
    public pagoNiños(): number {
        return this._niños * 5;
    }
    public pagoTotal(): number {
        return this.pagoAdultos() + this.pagoNiños();
    }
    set nombre(nombre: string) {
        this._nombre = nombre;
    }
    get nombre(): string {
        return this._nombre;
    }
    set adultos(adultos: number) {
        this._adultos = adultos;
    }
    get adultos(): number {
        return this._adultos;
    }
    set niños(niños: number) {
        this._niños = niños;
    }
    get niños(): number {
        return this._niños;
    }
}