// Ativa e importa o driver de conexão com o MySQL com suporte a Promises (async/await)
import mysql from 'mysql2/promise';
// Importar o pacote dotenv responsável por ler arquivos externos de ambiente

// Configura o grupo de conexões (Pool) seguro e reaproveitável com o banco MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306,
    waitForConnections: true, // Se todas as conexões estiverem ocupadas, manda o próximo pedido esperar em fila
    connectionLimit: 10,       // Limite máximo de 10 conexões abertas ao mesmo tempo
    queueLimit: 0              // Sem limite de fila de espera; aceita requisições até o Node processar
});

// Exporta o pool de conexões pronto para ser consumido pelas rotas do resto do projeto
export { pool };