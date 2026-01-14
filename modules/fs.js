// Importa os módulos nativos do Node.js para manipulação de arquivos e caminhos
const fs = require("fs");
const path = require("path");

// Cria uma nova pasta chamada 'test' dentro do diretório atual
//fs.mkdir(path.join(__dirname, '/test'), (error) => {
//   if (error) {
//    console.log('Erro', error);
//    } else {
//       console.log('Pasta criada com sucesso');
//    }
//});

// Cria (ou sobrescreve) o arquivo 'test.txt' dentro da pasta 'test' com o conteúdo 'Hello Node!'
fs.writeFile(
  path.join(__dirname, "test", "test.txt"),
  "Hello Node!",
  (error) => {
    if (error) {
      return console.log("Erro", error);
    } else {
      console.log("Arquivo criado com sucesso!");
    }
  }
);

// Adiciona o texto 'Hello Word!' ao final do arquivo 'test.txt'
fs.appendFile(
  path.join(__dirname, "test", "test.txt"),
  "Hello Word!",
  (error) => {
    if (error) {
      return console.log("Erro", error);
    } else {
      console.log("Arquivo alterado com sucesso!");
    }
  }
);

// Lê o conteúdo do arquivo 'test.txt' e exibe no console
fs.readFile(path.join(__dirname, "test", "test.txt"), "utf8", (error, data) => {
  if (error) {
    return console.log("Erro", error);
  }
  console.log(data);
});
