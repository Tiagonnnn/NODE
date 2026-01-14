// Importa o mongoose para manipulação do banco MongoDB
const mongoose = require("mongoose");

// Define o schema do usuário, com campos obrigatórios
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
    minlenghth: 7, // Mínimo de 7 caracteres
  },
});

// Cria o modelo User baseado no schema definido
const UserModel = mongoose.model("User", userSchema);

// Exporta o modelo para uso em outros arquivos
module.exports = UserModel;
