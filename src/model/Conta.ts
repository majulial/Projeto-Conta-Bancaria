export abstract class Conta {


    // ATRIBUTOS DA CLASSE 
    private _numero: number;
    private _agencia: number;
    private _titular: string;
    private _tipo: number;
    private _saldo: number;


  
// METODO CONSTRUTOR
	constructor(numero: number, agencia: number, titular: string, tipo: number, saldo: number) {
		this._numero = numero;
		this._agencia = agencia;
		this._titular = titular;
		this._tipo = tipo;
		this._saldo = saldo;
	}
    
// METODOS GET E SET
      /**
     * Getter numero
     * @return {number}
     */
	public get numero(): number {
		return this._numero;
	}


    /**
     * Getter titular
     * @return {string}
     */
	public get titular(): string {
		return this._titular;
	}

    /**
     * Getter agencia
     * @return {number}
     */
	public get agencia(): number {
		return this._agencia;
	}

    /**
     * Getter tipo
     * @return {number}
     */
	public get tipo(): number {
		return this._tipo;
	}

    /**
     * Getter saldo
     * @return {number}
     */
	public get saldo(): number {
		return this._saldo;
	}


    /**
     * Setter numero
     * @param {number} value
     */
	public set numero(value: number) {
		this._numero = value;
	}

    /**
     * Setter agencia
     * @param {number} value
     */
	public set agencia(value: number) {
		this._agencia = value;
	}

    /**
     * Setter titular
     * @param {string} value
     */
	public set titular(value: string) {
		this._titular = value;
	}

    /**
     * Setter tipo
     * @param {number} value
     */
	public set tipo(value: number) {
		this._tipo = value;
	}

    /**
     * Setter saldo
     * @param {number} value
     */
	public set saldo(value: number) {
		this._saldo = value;
	}

// METODOS AUXILIARES


// OPÇAO SACAR

public sacar(valor: number): boolean {

    /******************************************
    OPÇAO ALTERNATIVA PARA VERIFICAR SE O VALOR É MENOR OU IGUAL A 0

    if (valor <= 0) {
    console.log("O valor deve ser positivo");
    return false;
    }
    */
    if (valor > this._saldo) {
        console.log(/*Colors.fg.red,*/ "Saldo Insuficiente!"/* ,Colors.reset*/);
        return false;
    }

    this._saldo -= valor;
    return true;
}

// OPÇAO DEPOSITAR || CÓDIGO ALTERNATIVO (NÃO ESTÁ NO COOKBOOK)

public depositar(valor: number): void {

    if (valor <= 0)
        console.log(/*Colors.fg.red,*/ "O valor deve ser positivo"/*, Colors.reset*/);
    else
        this._saldo += valor;
}


// TIPO CONTA
  
    public visualizar (): void{

    let tipo: string;

    switch (this._tipo){
        case 1:
            tipo = "Conta Corrente";
        break;
        case 2:
            tipo = "Conta Poupança";
        break;
        default:
            tipo = "Opção Inválida";

    }
        
    console.log("\n************************************");
    console.log("        DADOS DA CONTA               ");
    console.log("************************************");
    console.log(`Número da conta: ${this._numero}`);
    console.log(`Número da agência: ${this._agencia}`);
    console.log(`Nome do titular: ${this._titular}`);
    console.log(`Tipo da conta: ${tipo}`);
    console.log(`Saldo da conta: R$: ${this._saldo.toFixed(2)}`);
    }



}

