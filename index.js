// Importa a classe Person definida em person.js
const { Person } = require("./person");
// Carrega variáveis de ambiente do arquivo .env
const dotenv = require("dotenv");
// Importa função para conectar ao banco de dados
const connectToDatabase = require("./src/database/connect");

// Inicializa as variáveis de ambiente
dotenv.config();

// Realiza a conexão com o banco de dados
connectToDatabase();

// Importa módulos opcionais para manipulação de path, arquivos e servidor HTTP
//require('./modules/path');
//require('./modules/fs');
//require('./modules/http');

// Importa e executa o servidor Express
require("./modules/express");

// Exemplo de instância da classe Person
//const person = new Person('Felipe');
