import { Input } from "./src/util/Input";
import { colors } from "./src/util/Colors";
import { ContaCorrente } from "./src/model/ContaCorrente";
import { ContaPoupanca } from "./src/model/ContaPoupança";
import { ContaController } from "./src/controller/ContaController";
import { formatarMoeda } from "./src/util/Currency";


//CRIAR UM OBJETO GLOBAL DA CLASS CONTROLLER (DENTREO DO OBJETO TEREMOS CONTROLE DA CONTROLLER)

const contas = new ContaController();

//CRIAÇÃO DE ARRAY CONTENDO OS TIPOS DE CONTAS  USANDO SELECT CRIANDO GLOBALMENTE 

const tipoContas = ['Conta Corrente', 'Conta Poupança'];



export function main() {

    let op: number;

    criarContasTeste();


    /*
    // INSTACIAR OBJETOS DA CLASSE
    
   
    
    //TESTES SACAR
    
    console.log("Sacar 100.00: ", c1.sacar(100.00));
    console.log("Sacar 200000.00: ", c1.sacar(200000.00));
    console.log("Sacar 0.00: ", c1.sacar(0.00));
    /////////////////////////////////////////////////////
    
    // TESTES DEPOSITAR
    ;
    console.log("Depositar -10.00: ");
     c1.depositar(-10.00)
    console.log("Depositar 500.00: "); 
    c1.depositar(500.00);
    
    c1.visualizar();
    
    */

    /*
    // TESTES DA CLASS CONTA CORRENTE 
    
    const cc1 = new ContaCorrente(2, 5678, "Bia", 1, 200000.00, 2000.00);
    
    cc1.visualizar();
    
    // TESTE CONTA POUPANÇA
    
    const cp = new ContaPoupanca(3, 5555, "Bárbara", 2, 300000.00, 10);
    
    cp.visualizar();
    
    //TESTE SACAR NOVO COM LIMITE 
    
    console.log("Sacar 100.00: ", cc1.sacar(1000.00));
    console.log("Sacar 200000.00: ", cc1.sacar(200000.00));
    
    cc1.depositar(500.00);
    
    cc1.visualizar();
    
    */
    while (true) {

        console.log(colors.bg.white, colors.fg.yellow,
            "\n=========================================================")
        console.log("\n||                       NUSBANK                       ||")
        console.log("\n=========================================================")
        console.log("\n||                                                     ||")
        console.log("\n||              1 - Criar conta                        ||")
        console.log("\n||               2 - Listar todas as contas            ||")
        console.log("\n||               3 - Buscar conta por número           ||")
        console.log("\n||               4 - Atualizar dados da conta          ||")
        console.log("\n||               5 - Apagar conta                      ||")
        console.log("\n||               6 - Sacar                             ||")
        console.log("\n||               7 - Depositar                         ||")
        console.log("\n||               8 - Transferir valores entre contas   ||")
        console.log("\n||               9 - Buscar conta por nome             ||")
        console.log("\n||               0 - Sair                              ||")
        console.log("\n=========================================================",
            colors.reset
        )



        console.log("Digite a operação desejada: ")
        op = Input.questionInt("");
        //keyPress();

        if (op === 0) {
            sb();
        }


        switch (op) {

            case 1:
                console.log("\n\nCriar Conta\n\n");
                criarConta();
                keyPress()

                break;
            case 2:
                console.log("\n\nListar todas as Contas\n\n");
                contas.listarTodas();
                keyPress()

                break;
            case 3:
                console.log("\n\nConsultar dados da Conta - por número\n\n");
                buscarContaPorNumero();
                keyPress()

                break;
            case 4:
                console.log("\n\nAtualizar dados da Conta\n\n");
                atualizarConta();
                keyPress()

                break;
            case 5:
                console.log("\n\nApagar uma Conta\n\n");
                deletarContaPorNumero();
                keyPress()

                break;
            case 6:
                console.log("\n\nSaque\n\n");
                sacar();
                keyPress()

                break;
            case 7:
                console.log("\n\nDepoósito\n\n");
                depositar();
                keyPress()

                break;
            case 8:
                console.log("\n\nTransferência entre Contas");
                transferir();
                keyPress()

                break;
            case 9:
                console.log("\n\nProcurar conta por nome do Titular");
                procurarPorTitular();
                keyPress()

                break;
            default:
                console.log("\nOpção Inválida!!\n");
        }

        //PAUSAS ENGTREA AS OPÇÕES

        function keyPress(): void {
            console.log("\nPressione enter para continuar...");
            Input.prompt();
        }




    }

    // OPÇÃO 1: CRIAR CONTA NOVA

    function criarConta() {
        console.log("Digite o número da agência: ")
        const agencia = Input.questionInt("");

        console.log("Digite o nome do titular: ")
        const titular = Input.question("");

        console.log("Selecione tipo de conta :")
        const tipo = Input.keyInSelect(tipoContas, "", { cancel: false }) + 1;

        console.log("Digite o saldo da conta: :")
        const saldo = Input.questionFloat("");

        switch (tipo) { 
            case 1: //CONTA CORRENTE
                console.log("Digite o limite da conta: ");
                const limite = Input.questionFloat("");
                contas.cadastrar(new ContaCorrente(contas.gerarNumero(), agencia, titular, tipo, saldo, limite));

                break;

            case 2: //CONTA PÓUPANÇA
                console.log("Digite o dia de aniversário: ");
                const aniversário = Input.questionInt("");
                contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), agencia, titular, tipo, saldo, aniversário));

                break;
        }





    }

    //OP 4 ATT CONTA 

    function atualizarConta(): void {

        // SOLICITA O NÚMERO DA CONTA
        console.log("Digite o número da conta: ");
        const numero = Input.questionInt("");

        // CONSULTANDO EXISTÊNCIA 
        const conta = contas.buscarNoArray(numero);


        // SE ACONTA EXISTIR OU SEJA SE FOR DIFERENTE  DE NULA 
        if (conta !== null) {

            // GUARDA VALORES ATUAIS DA CONTA 

            let agencia = conta.agencia;
            let titular = conta.titular;
            const tipo = conta.tipo;
            let saldo = conta.saldo;

            // ATT DA CONTA 

            console.log(`\nagência atual: ${agencia}`);
            console.log(`\nDigite o número da nova conta \n (Pressione ENTER para manter o valor atual)`);

            // ATT PASSANDO O PARÂMETRO (DEFAULT INPUT) PARA QUE O CONFIRMAR FUNCIONE DE FORMA SIMPLES. USANDO O (QuestionInt CERTIFICA A VALIDAÇÃO DOS DADOS)

            agencia = Input.questionInt("", { defaultInput: agencia });

            // ATT DA TITULAR 

            console.log(`\nNome atual do titular: ${titular}`);
            console.log(`\nDigite o novo nome do titular\n (Pressione ENTER para manter o valor atual)`);
            titular = Input.question("", { defaultInput: titular });

            /*
            entrada = Input.question("");

            titular = entrada.trim() === "" ? titular : entrada;
            */

            //  ATT SALDO
            console.log(`\nSaldo Atual: ${saldo}`);
            console.log("Digite o valor do novo saldo \n (Pressione ENTER para manter o valor atual)");
            saldo = Input.questionFloat("", { defaultInput: saldo });

            /*

           FORMA ANTIGA PARA ATT NOVO VALOR DO SALDO E CONVERSÃO DO , PARA .
           entrada = Input.question("");

           saldo = entrada.trim() === "" ? saldo : parseFloat(entrada.replace(",", "."));
           */
            switch (tipo) {
                case 1: { //CONTA CORRENTE
                    let limite: number = (conta as ContaCorrente).limite;

                    //ATT LIMITE
                    console.log(`\nLimite atual: ${formatarMoeda(limite)}`);
                    console.log("Digite o valor do novo limite \n (Pressione ENTER para manter o valor atual)");
                    limite = Input.questionFloat("", { defaultInput: limite });

                    /*
                    entrada = Input.question("");

                    limite = entrada.trim() === "" ? limite : parseFloat(entrada.replace(",", "."));
                    */

                    contas.cadastrar(new ContaCorrente(
                        contas.gerarNumero(), agencia, titular, tipo, saldo, limite));


                    break;

                } case 2: { //CONTA POUPANÇA

                    let aniversario: number = (conta as ContaPoupanca).aniversario;

                    // Atualização da Aniversário
                    console.log(`\nAniversário Atual: ${aniversario}`);
                    console.log("Digite o novo dia do aniversário \n (Pressione ENTER para manter)");
                    aniversario = Input.questionInt("", { defaultInput: aniversario });


                    /*
            
                        MANEIRA ANTIGA DE CONVERSÃO 
                
                    let entrada = Input.question("");
            
                   aniversario = entrada.trim() === "" ? aniversario : parseInt(entrada);
                    */

                    contas.atualizar(new ContaPoupanca(
                        numero, agencia, titular, tipo, saldo, aniversario));

                    break;
                }
            }



        } else {
            console.log(colors.fg.redstrong, "A conta número ", numero, "não existe", colors.reset)
        }
    }

    // OP 5 DELETAR

    function deletarContaPorNumero(): void {

        console.log("Digite o número da conta: ");
        const numero = Input.questionInt("");

        const conta = contas.buscarNoArray(numero);

        if (conta !== null) {
            console.log(colors.fg.yellow, `Tem certeza que deseja rcluir a conta de númerpo ${numero} [y/n]`, colors.reset);

            const confirm = Input.keyInYNStrict("");
            if (confirm)
                contas.deletar(numero);
            else
                console.log("Operação cancelada!");
        } else {
            console.log(colors.fg.redstrong, `A conta número ${numero} não foi encontrada!`, colors.reset)
        }


    }




}


//PROCURAR UMA CONTA PELO NÚMERO OP 3 

function buscarContaPorNumero(): void {
    console.log("Digite o número da conta: ");
    const numero = Input.questionInt("");

    contas.procurarPorNum(numero);
}

// FUNCTION  SACAR 
function sacar(): void {
    console.log("Digite o número da conta: ");
    const numero = Input.questionInt("");

    const conta = contas.buscarNoArray(numero);

    if (conta !== null) {
        console.log("Digite o valor do saque: ");
        const valor = Input.questionFloat("");

        contas.sacar(numero, valor);
    }
    else {
        console.log(colors.fg.red, `A conta número ${numero} não foi encontrada!`, colors.reset);
    }
}

// DEPOSITAR

function depositar(): void {

    console.log("Digite o número da conta: ");
    const numero = Input.questionInt("");

    const conta = contas.buscarNoArray(numero);

    if (conta !== null) {
        console.log("Digite o valor do depósito: ");
        const valor = Input.questionFloat("");

        contas.depositar(numero, valor);
    }
    else {
        console.log(colors.fg.red, `A conta número ${numero} não foi encontrada!`, colors.reset);
    }
}

//TRANSFERIR 

function transferir(): void{

    console.log("Digite o número da Conta de Origem6: ");
    const numeroOrigem = Input.questionInt("");
    console.log("Digite o número da Conta de Destino: ");
    const numeroDestino = Input.questionInt("");

    const contaOrigem = contas.buscarNoArray(numeroOrigem);
    const contaDestino = contas.buscarNoArray(numeroDestino);

    if(contaOrigem === null){

        console.log(colors.fg.red, `A Conta de Origem número ${numeroOrigem} não foi encontrada!`);

    }else if(contaDestino === null)    {

        console.log(colors.fg.red, `A Conta de Destino número ${numeroDestino} não foi encontrada!`);

    }else{
        console.log("Digite o valor da Transferência: ");
        const valor = Input.questionFloat("");

        contas.transferir(numeroOrigem, numeroDestino, valor);
    }
}

function procurarPorTitular(): void{

    // Solicita o nome do titular
    console.log("Digite o Nome do Titular: ");
    const titular = Input.question("");

    // Localiza a conta a partir do nome do titular
    contas.procurarPorTitular(titular);
}



function sb(): void {
    console.log("\n=========================================================")
    console.log("\n                                                         ")
    console.log("❀  Projeto Desenvolvido por: Júlia de Lima dos Santos    ❀");
    console.log("\ngithub.com/majulial");
    console.log("Generation Brasil - generation@generation.org");
    console.log("\n=========================================================")
}


function criarContasTeste(): void {

    // Instâncias da Classe ContaCorrente
    contas.cadastrar(new ContaCorrente(contas.gerarNumero(), 1234, 'Amanda Magro', 1, 1000000.00, 100000.00));
    contas.cadastrar(new ContaCorrente(contas.gerarNumero(), 4578, 'João da Silva', 1, 1000.00, 100.00));

    // Instâncias da Classe ContaPoupança
    contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), 5789, "Geana Almeida", 2, 10000, 10));
    contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), 5698, "Jean Lima", 2, 15000, 15));

}


main();