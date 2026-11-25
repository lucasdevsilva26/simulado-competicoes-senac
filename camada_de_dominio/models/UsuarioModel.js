class UsuarioModel {
  constructor(id, tipo, nome, email, senha_hash, cpf, telefone, endereco) {
    this.id = id;
    this.tipo = tipo;
    this.nome = nome;
    this.email = email;
    this.senha_hash = senha_hash;
    this.cpf = cpf;
    this.telefone = telefone;
    this.endereco = endereco;
  }
}

export default UsuarioModel;
