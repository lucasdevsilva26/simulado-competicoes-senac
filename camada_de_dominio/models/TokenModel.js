class TokenModel {
  constructor(id, usuario_id, token, criado_em, expirado_em) {
    this.id = id;
    this.usuario_id = usuario_id;
    this.token = token;
    this.criado_em = criado_em;
    this.expirado_em = expirado_em;
  }
}

export default TokenModel;
