import leia = require("readline-sync");

let op: number;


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




















 function sb(): void {
console.log("\n=========================================================")
console.log("\n                                                         ")
console.log("❀  Projeto Desenvolvido por: Júlia de Lima dos Santos    ❀");
console.log("\ngithub.com/majulial");
console.log("Generation Brasil - generation@generation.org");
console.log("\n=========================================================")
 }