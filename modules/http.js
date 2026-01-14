// Importa o módulo HTTP nativo do Node.js
const http = require("http");

// Define a porta do servidor
const port = 8080;

// Cria o servidor HTTP
const server = http.createServer((req, res) => {
  // Rota para página inicial
  if (req.url === "/home") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Home page</h1>");
  }

  // Rota para retornar lista de usuários
  if (req.url === "/users") {
    const users = [
      {
        nome: "John Doe",
        email: "john@doe.com",
      },
      {
        nome: "Jane Doe",
        email: "jane@doe.com",
      },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }
});

// Inicia o servidor na porta definida
server.listen(port, () => {
  console.log(`Rodando na porta ${port}`);
});
