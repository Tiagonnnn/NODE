// Importa o framework Express e o modelo de usuário
const express = require("express");
const UserModel = require("../src/models/user.model");

// Cria uma instância do aplicativo Express
const app = express();

// Permite que o Express interprete requisições com JSON
app.use(express.json());

// Middleware para logar o tipo de requisição recebida
app.use((req, res, next) => {
  console.log(`Request Type: ${req.method}`);
  next();
});

// Rota para buscar todos os usuários
app.get("/users", async (req, res) => {
  try {
    const users = await UserModel.find({});
    res.status(200).json(users);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

// Rota para buscar um usuário pelo ID
app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findById(id);
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

// Rota para criar um novo usuário
app.post("/users", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Rota para atualizar parcialmente um usuário pelo ID
app.patch("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Rota para deletar um usuário pelo ID
app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndDelete(id);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
/****************************************************************/

// Inicia o servidor Express na porta 8080
const port = 8080;
app.listen(port, () => {
  console.log(`Rodando com Express na porta ${port}!`);
});
