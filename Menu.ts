import {Conta} from "./src/model/Conta"
import { Input } from "./src/util/Input";
import { colors } from "./src/util/Colors";
import { ContaCorrente } from "./src/model/ContaCorrente";
import { ContaPoupanca } from "./src/model/ContaPoupança";



export function main(){

let op: number;

/*
// INSTACIAR OBJETOS DA CLASSE

const c1 = new Conta(1, 123, "Sofi", 1, 100000.00);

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
// TESTES DA CLASS CONTA CORRENTE 

const cc1 = new ContaCorrente(2, 5678, "Bia", 1, 200000.00, 2000.00);

cc1.visualizar();

// TESTE CONTA POUPANÇA

const cp = new ContaPoupanca(3, 5555, "Bárbara", 2, 300000.00, "10/10/1980");

cp.visualizar();

//TESTE SACAR NOVO COM LIMITE 

console.log("Sacar 100.00: ", cc1.sacar(1000.00));
console.log("Sacar 200000.00: ", cc1.sacar(200000.00));

cc1.depositar(500.00);

cc1.visualizar();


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
console.log("\n||               0 - Sair                              ||")
console.log("\n=========================================================",
    colors.reset
)

console.log("Digite a operação desejada: ")
op = Input.questionInt("");
keyPress();

if (op === 0){
    sb();
}

function keyPress(): void {
    console.log("\nPressione enter para continuar...");
    Input.prompt();
}
 



}















 function sb(): void {
console.log("\n=========================================================")
console.log("\n                                                         ")
console.log("❀  Projeto Desenvolvido por: Júlia de Lima dos Santos    ❀");
console.log("\ngithub.com/majulial");
console.log("Generation Brasil - generation@generation.org");
console.log("\n=========================================================")
 }

}
main();