class UsuarioDTO {
  constructor(tipo, nome, email, senha, cpf, telefone, endereco) {
    this.tipo = tipo;
    this.nome = nome;
    this.email = email;
    this.senha = senha;
    this.cpf = cpf;
    this.telefone = telefone;
    this.endereco = endereco;
  }
}

export default UsuarioDTO;
