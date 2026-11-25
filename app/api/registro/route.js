/**
 * @swagger
 * /api/registro:
 *  post:
 *   tags: ["Autenticação"]
 *   summary: #
 *   description: #
 *   parameters:
 *    - in: query
 *      name: tipo
 *      type: integer
 *      description: Digite o tipo de usuário [1]Paciente ou [2]Profissional
 *    - in: query
 *      name: nome
 *      required: true
 *      type: string
 *      description: Digite seu nome.
 *    - in: query
 *      name: email
 *      required: true
 *      type: stringrobertoSS1robertoss@email.com
 *      description: Digite seu e-mail.
 *    - in: query
 *      name: senha
 *      required: true
 *      type: string
 *      description: Digite sua senha.
 *    - in: query
 *      name: cpf
 *      required: true
 *      type: string
 *      description: Digite seu CPF.
 *    - in: query
 *      name: telefone
 *      required: true
 *      type: string
 *      description: Digite seu número de telefone.
 *    - in: query
 *      name: endereco
 *      required: true
 *      type: string
 *      description: Digite seu endereço.
 *   responses:
 *    404:
 *     description: Preencha todos os campos obrigatórios para prosseguir!
 *    200:
 *     description: Usuário autenticado.
 */

import db from "../../../lib/db.js";
import UsuarioDTO from "../../../documents/camada_de_dominio/dtos/UsuarioDTO.js";
import { cookies } from "next/headers.js";

export async function POST(request) {
  const body = await request;

  const usuarioDTO = new UsuarioDTO(
    body.nextUrl.searchParams.get("tipo"),
    body.nextUrl.searchParams.get("nome"),
    body.nextUrl.searchParams.get("email"),
    body.nextUrl.searchParams.get("senha"),
    body.nextUrl.searchParams.get("cpf"),
    body.nextUrl.searchParams.get("telefone"),
    body.nextUrl.searchParams.get("endereco"),
  );

  if (!usuarioDTO.tipo) {
    usuarioDTO.tipo = 1;
  }

  console.log(usuarioDTO);
  if (
    !usuarioDTO.nome ||
    !usuarioDTO.email ||
    !usuarioDTO.senha_hash ||
    !usuarioDTO.cpf ||
    !usuarioDTO.telefone ||
    !usuarioDTO.endereco
  ) {
    return Response.json(
      { msg: "Preencha todos os campos obrigatórios para prosseguir!" },
      { status: 404 },
    );
  }

  const [verifyEmail] = await db.query(
    "SELECT id FROM usuarios WHERE email = ?",
    [usuarioDTO.email],
  );
  if (verifyEmail.length > 0) {
    return Response.json(
      { msg: "Este e-mail é inválido, tente outro!" },
      { status: 404 },
    );
  }

  const [verifyCPF] = await db.query("SELECT id FROM usuarios WHERE cpf = ?", [
    usuarioDTO.cpf,
  ]);
  if (verifyCPF.length > 0) {
    return Response.json(
      { msg: "Este CPF é inválido, tente outro!" },
      { status: 404 },
    );
  }

  const [verifyTelefone] = await db.query(
    "SELECT id FROM usuarios WHERE telefone = ?",
    [usuarioDTO.telefone],
  );
  if (verifyTelefone.length > 0) {
    return Response.json(
      { msg: "Este Telefone é inválido, tente outro!" },
      { status: 404 },
    );
  }

  const [result] = await db.query(
    `
    INSERT INTO 
    usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) 
    Values (?, ?, ?, ?, ?, ?, ?)`,
    [
      usuarioDTO.tipo,
      usuarioDTO.nome,
      usuarioDTO.email,
      usuarioDTO.senha_hash,
      usuarioDTO.cpf,
      usuarioDTO.telefone,
      usuarioDTO.endereco,
    ],
  );

  const cookieStore = await cookies();

  const token = cookieStore.get("token");
  const newToken = crypto.randomUUID();
  cookieStore.set("token", newToken);

  const [tokenResult] = await db.query(
    `
    INSERT INTO 
    tokens (usuario_id, token, expirado_em) 
    Values (?, ?, DATE_ADD(NOW(), INTERVAL 1 DAY))`,
    [result.insertId, newToken],
  );

  return Response.json({ msg: "Usuário autenticado" }, { status: 200 });
}
