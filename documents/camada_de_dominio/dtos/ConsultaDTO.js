class ConsultaDTO {
  constructor(
    usuario_id,
    profissional_id,
    valor,
    endereco,
    data_consulta,
    situacao,
  ) {
    this.usuario_id = usuario_id;
    this.profissional_id = profissional_id;
    this.valor = valor;
    this.endereco = endereco;
    this.data_consulta = data_consulta;
    this.situacao = situacao;
  }
}

export default ConsultaDTO;
