class MarcadorModel {
  constructor(
    id,
    usuario_id,
    glicemia,
    sistolica,
    diastolica,
    peso,
    criado_em,
    atualizado_em,
  ) {
    this.id = id;
    this.usuario_id = usuario_id;
    this.glicemia = glicemia;
    this.sistolica = sistolica;
    this.diastolica = diastolica;
    this.peso = peso;
    this.criado_em = criado_em;
    this.atualizado_em = atualizado_em;
  }
}

export default MarcadorModel;
