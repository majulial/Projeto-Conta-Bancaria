import {Conta} from "./Conta";
export class ContaPoupanca extends Conta {
    // ATRIBUTOS ESPECIFICOS DE CONTA CORRENTE 

    private _aniversario: number;


       constructor(
        numero: number,
        agencia: number,
        titular: string,
        tipo: number,
        saldo: number,
        aniversario: number
    ) {
        super(numero, agencia, titular, tipo, saldo);
        this._aniversario = aniversario;
    }

        // METODOS GET E SET ESPECIFICOS CONTA POUPANÇA


    public get aniversario() {
        return this._aniversario;
    }


    public set aniversario(aniversario: number) {
        this._aniversario = aniversario;
    }



 
// VISUALIZANDO LIMITE DA CONTA

    public visualizar(): void {
        super.visualizar();
        console.log(`Dia do aniversário: ${this._aniversario}`);
        
    }

}