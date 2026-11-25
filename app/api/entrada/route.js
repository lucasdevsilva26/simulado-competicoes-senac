/**
 * @swagger
 * /api/entrada:
 *  post:
 *   tags: ["Autenticação"]
 *   summary: #
 *   description: #
 *   parameters:
 *    - in: query
 *      name: email
 *      type: string
 *      description: Digite seu email.
 *    - in: query
 *      name: senha
 *      type: string
 *      description: Digite sua senha.
 *   responses:
 *    404:
 *     description: O usuário não foi encontrado!
 *    400:
 *     description: Senha incorreta!
 *    200:
 *     description: Usuário autenticado.
 */

import { cookies } from "next/headers.js";
import UsuarioModel from "../../../documents/camada_de_dominio/models/UsuarioModel.js";
import db from "../../../lib/db.js";

export async function POST(request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  const [tokenVerifyResult] = await db.query(
    "SELECT id FROM tokens WHERE token LIKE ?",
    [`%${token}`],
  );

  console.log(tokenVerifyResult);

  if (tokenVerifyResult.length > 0) {
    return Response.json(
      { msg: "Usuário autenticado por token!" },
      { status: 200 },
    );
  }

  const body = await request;
  const email = body.nextUrl.searchParams.get("email");
  const senha = body.nextUrl.searchParams.get("senha");

  const [result] = await db.query(
    "SELECT id, senha_hash FROM usuarios WHERE email = ?;",
    [email],
  );

  if (result.length === 0) {
    return Response.json(
      { msg: "O usuário não foi encontrado!" },
      { status: 404 },
    );
  }

  const usuario = new UsuarioModel(
    result[0].id,
    result[0].tipo,
    result[0].nome,
    result[0].email,
    result[0].senha_hash,
    result[0].cpf,
    result[0].telefone,
    result[0].endereco,
  );

  if (usuario.senha_hash !== senha) {
    return Response.json({ msg: "Senha incorreta!" }, { status: 400 });
  }

  const newToken = crypto.randomUUID();
  cookieStore.set("token", newToken);

  const [tokenResult] = await db.query(
    `
    INSERT INTO 
    tokens (usuario_id, token, expirado_em) 
    Values (?, ?, DATE_ADD(NOW(), INTERVAL 1 DAY))`,
    [result[0].id, newToken],
  );

  return Response.json({ msg: "Usuário autenticado" }, { status: 200 });
}
