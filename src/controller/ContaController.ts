import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";
import { formatarMoeda } from "../util/Currency";

//CONTA CONTROLLER CUIDA DA INTERFACE FUNCIONALIDADES (CONTA REPOSITORY)


//CONTA É UMA SUPER CONTA QUE SUPORTA TOAS (UMA CONTA GENÉRICA)

export class ContaController implements ContaRepository{
   

    private listaContas = new Array<Conta>();

    public numero: number = 0;

    //MÉTODOS CRUD
    procurarPorNum(numero: number): void {
        const buscarConta = this.buscarNoArray(numero);
        if (buscarConta !== null)
            buscarConta.visualizar();
        else
            console.log(colors.fg.red, "\nConta não 'Encontrada\n", colors.reset);
    }

    listarTodas(): void {
        for (let conta of this.listaContas){
            conta.visualizar();
        
        }
    }

     procurarPorTitular(titular: string): void {

        //FILTRAGEM DOS DADOS 
        const buscaPorTitular = this.listaContas.filter(conta =>
            conta.titular.toLocaleUpperCase().includes(titular.toLocaleUpperCase())
        );
        //LISTAGEM DOS DADOS 

        if(buscaPorTitular.length > 0){
            buscaPorTitular.forEach(conta => conta.visualizar());
        }else {
            console.log(colors.fg.redstrong, `Nenhuma conta foi encontrada`, colors.reset);
        }

    }

    cadastrar(conta: Conta): void {
        this.listaContas.push(conta);
        console.log(colors.fg.green,`A conta número ${conta.numero} foi cadastrada com sucesso!`, colors.reset)
    }

    atualizar(conta: Conta): void {
            const buscaConta = this.buscarNoArray(conta.numero);

    if (buscaConta != null) {
        this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
        console.log(
            colors.fg.green,
            `\nA Conta número ${conta.numero} foi Atualizada com Sucesso!`,
            colors.reset
        );
    } else {
        console.log(colors.fg.red, "\nConta não Encontrada!", colors.reset);
    }
       
    }

    deletar(numero: number): void {
        const buscarConta = this.buscarNoArray(numero);
        if (buscarConta !== null){
            this.listaContas.splice(this.listaContas.indexOf(buscarConta), 1);
        console.log(colors.fg.green,`A conta foi deletada com sucesso`, colors.reset);
    }
        else
            console.log(colors.fg.red, "\nConta não Encontrada\n", colors.reset);
    }

    //MÉTODOS BANCÁRIOS 

    sacar(numero: number, valor: number): void{
        const buscaConta = this.buscarNoArray(numero);

        if(buscaConta !== null){
            if(buscaConta.sacar(valor)===true)
                console.log(colors.fg.greenstrong,`O saque no valor de ${formatarMoeda(valor)} na conta número ${numero} foi realizado com sucesso! `);
        } else 
            console.log(colors.fg.red,`\n A conta número ${numero} não foi encontrada!`);
    }

    

    depositar(numero: number, valor: number): void {
       const buscaConta = this.buscarNoArray(numero);

        if(buscaConta !== null){
            buscaConta.depositar(valor)
                console.log(colors.fg.greenstrong,`O depósito no valor de ${formatarMoeda(valor)} na conta número ${numero} foi realizado com sucesso! `);
        } else 
            console.log(colors.fg.red,`\n A conta número ${numero} não foi encontrada!`);
    } 

    transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {

        const buscaContaOrigem = this.buscarNoArray(numeroOrigem);
        const buscaContaDesttino = this.buscarNoArray(numeroDestino);

              if(buscaContaOrigem !== null && buscaContaDesttino !== null){
            if(buscaContaOrigem.sacar(valor)===true)
                console.log(colors.fg.greenstrong,`A transferência no valor de ${formatarMoeda(valor)} da conta número ${numeroOrigem} para a conta número ${numeroDestino} foi realizado com sucesso! `, colors.reset);
        } else 
            console.log(colors.fg.red,`\n A conta de origem e/ou destino não foi encontrada!`);


    }

        //MÉTODOS AUXILIARES


        //GERANDO NUMERO DAS CONTAS CRIADAS

        public gerarNumero(): number{
            return ++ this.numero;
        }

        public buscarNoArray(numero: number): Conta | null{
            for (let conta of this.listaContas){
                if (conta.numero === numero)
                    return conta
            }
            return null;
        }
}