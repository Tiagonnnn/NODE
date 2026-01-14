// Importa o módulo path para manipulação de caminhos de arquivos
const path = require("path");

// Exibe o nome do arquivo atual
console.log(path.basename(__filename));

// Exibe o diretório do arquivo atual
console.log(path.dirname(__filename));

// Exibe a extensão do arquivo atual
console.log(path.extname(__filename));

// Exibe um objeto com informações detalhadas do arquivo
console.log(path.parse(__filename));

// Junta partes do caminho para formar um novo caminho
console.log(path.join(__dirname, "test", "test.html"));
