// Importa a conexão estabelecida pelo pool do arquivo vizinho
import { pool } from './database.js';

// Função assíncrona responsável por conectar ao banco e validar as estruturas DDL
export async function conectarBanco() {
    try {
        console.log("Conectando Banco de Dados...");
        // String contendo o código SQL nativo para estruturação da tabela
        const queryProduto = `
        CREATE TABLE IF NOT EXISTS produto(
                id int auto_increment primary key,
                nome varchar(30),
                ativo boolean,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) CHARACTER SET utf8mb4;
        `;
        // O Node dispara a query assincronamente para o MySQL através da rede
        await pool.query(queryProduto);
        console.log("Tabela criada com sucesso!");
    } catch (erro) {
        // Caso ocorra erro de digitação no SQL ou rede, captura a mensagem aqui sem quebrar o servidor
        console.error('ERROR: query não executada! ' + erro.message);
    }
}