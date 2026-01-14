// Classe que representa uma pessoa
class Person {
  // Recebe o nome da pessoa ao instanciar
  constructor(name) {
    this.name = name;
  }

  // Retorna uma frase com o nome da pessoa
  sayMyName() {
    return `My name is ${this.name}!`;
  }
}

// Exporta a classe Person para outros arquivos
module.exports = {
  Person,
};
