class ConsultaModel {
  constructor(
    id,
    usuario_id,
    profissional_id,
    valor,
    endereco,
    data_consulta,
    situacao,
    criado_em,
    atualizado_em,
  ) {
    this.id = id;
    this.usuario_id = usuario_id;
    this.profissional_id = profissional_id;
    this.valor = valor;
    this.endereco = endereco;
    this.data_consulta = data_consulta;
    this.situacao = situacao;
    this.criado_em = criado_em;
    this.atualizado_em = atualizado_em;
  }
}

export default ConsultaModel;
