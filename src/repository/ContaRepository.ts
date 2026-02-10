import { Conta } from "../model/Conta";

export interface ContaRepository {
    //MÉTODOS DO CRUD (CREATE, READ, UPDATE, DELETE)
    procurarPorNum(numero: number): void;
    listarTodas(): void;
    cadastrar(conta: Conta): void;
    atualizar(conta: Conta): void;
    deletar(conta: number): void;
    procurarPorTitular(titular: string): void;

    //MÉTODOS BANCÁRIOS
    sacar(numero: number, valor: number): void;
    depositar(numero: number, valor: number): void;
    sacar(numero: number, numeroDestino: number, valor: number): void;
}