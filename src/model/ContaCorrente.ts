import {Conta} from "./Conta";
export class ContaCorrente extends Conta {
    // ATRIBUTOS ESPECIFICOS DE CONTA CORRENTE 

    private _limite: number;


       constructor(
        numero: number,
        agencia: number,
        titular: string,
        tipo: number,
        saldo: number,
        limite: number
    ) {
        super(numero, agencia, titular, tipo, saldo);
        this._limite = limite;
    }

        // METODOS GET E SET ESPECIFICOS CONTA CORRENTE

    /**
     * Getter limite
     * @return {number}
     */
	public get limite(): number {
		return this._limite;
	}

    /**
     * Setter limite
     * @param {number} value
     */
	public set limite(value: number) {
		this._limite = value;
	}


    /******************************************
     * METODO SACAR SUBSCRITO
   METODO SACAR VERIFICA A SOMA DO SALDO E LIMITE PARA VER SE O SAQUE NÃO ULTRAPASSA OS 2 VALORES JUNTOS 
    */


    public sacar(valor: number): boolean {


    if (valor > this.saldo + this._limite) {
        console.log(/*Colors.fg.red,*/ "Saldo Insuficiente!"/* ,Colors.reset*/);
        return false;
    }

    this.saldo -= valor;
    return true;
}
 
// VISUALIZANDO LIMITE DA CONTA

    public visualizar(): void {
        super.visualizar();
        console.log(`Limite da conta: R$: ${this._limite.toFixed(2)}`);
        
    }

}