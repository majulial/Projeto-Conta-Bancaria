import leia from "readline-sync";
import {Conta} from "./model/Conta"



export function main(){

let op: number;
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

while (true) {
    

console.log("\n=========================================================")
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
console.log("\n=========================================================")


op = leia.questionInt("Digite a operacao desejada: ")


if (op === 0){
    sb();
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