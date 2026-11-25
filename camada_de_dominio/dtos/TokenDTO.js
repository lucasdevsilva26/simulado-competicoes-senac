class TokenDTO {
  constructor(id, usuario_id, token, criado_em, expirado_em) {
    this.usuario_id = usuario_id;
    this.token = token;
  }
}

export default TokenDTO;
