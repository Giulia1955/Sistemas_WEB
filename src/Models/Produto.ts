export class Produto {
    private _codigo: number;
    private _nome: string;
    private _valor: number;

    constructor(codigo: number, nome: string, valor: number) {
        this._codigo = codigo;
        this._nome = nome;
        this._valor = valor;
    }

    get codigo(): number {
        return this._codigo;
    }

    set codigo(codigo: number) {
        this._codigo = codigo;
    }

    get nome(): string {
        return this._nome;
    }

    set nome(nome: string) {
        this._nome = nome;
    }

    get valor(): number {
        return this._valor;
    }

    set valor(valor: number) {
        this._valor = valor;
    }
}