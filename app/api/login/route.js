import db from "../../../lib/db";
import validator from "validator";
import { criarToken } from "../../../lib/auth";
import bcrypt from "bcrypt";

export async function POST(request) {
  const body = await request.json();

  const usuario = {
    email: String(body?.user?.email).trim(),
    senha: String(body?.user?.senha).trim(),
  };

  function VerifyFormInfos() {
    if (!usuario.email || usuario.email.length === 0) {
      return Response.json(
        { msg: "O email está vázio, preencha o campo email!" },
        {
          status: 400,
        },
      );
    } else if (!validator.isEmail(usuario.email)) {
      return Response.json(
        { msg: "O email está inválido, tente outro!" },
        {
          status: 400,
        },
      );
    }
    if (!usuario.senha || usuario.senha.length === 0) {
      return Response.json(
        { msg: "A senha está vázia, preencha o campo senha!" },
        {
          status: 400,
        },
      );
    } else if (usuario.senha.length < 8) {
      return Response.json(
        { msg: "A senha está pequena, minímo 8 caracteres!" },
        {
          status: 400,
        },
      );
    }
  }
  const verifyResult = VerifyFormInfos();
  if (verifyResult) return verifyResult;

  const [verifyEmail] = await db.query(
    "SELECT id, senha_hash FROM usuarios WHERE email = ?",
    [usuario.email],
  );
  if (!Array.isArray(verifyEmail) || verifyEmail.length === 0) {
    return Response.json(
      { msg: "Este e-mail não foi cadastrado, tente outro!" },
      { status: 404 },
    );
  }

  const passVerify = await bcrypt.compare(
    usuario.senha,
    verifyEmail[0].senha_hash,
  );

  if (!passVerify) {
    return Response.json(
      { msg: "Esta senha está errada, tente outra!" },
      { status: 401 },
    );
  }

  await criarToken(verifyEmail[0].id);

  return Response.json(
    { msg: "E-mail verificado, acesso permitido!" },
    { status: 200 },
  );
}
