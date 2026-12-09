import db from "../../../lib/db";
import UsuarioDTO from "../../../documents/camada_de_dominio/dtos/UsuarioDTO";
import validator from "validator";
import { criarToken } from "../../../lib/auth";
import bcrypt from "bcrypt";

export async function POST(request) {
  const body = await request.json();
  const usuarioDTO = new UsuarioDTO(
    Number(body?.user?.tipo),
    String(body?.user?.nome).trim(),
    String(body?.user?.email).trim(),
    String(body?.user?.senha).trim(),
    String(body?.user?.cpf).replace(/\D/g, "").trim(),
    String(body?.user?.telefone).replace(/\D/g, "").trim(),
    String(body?.user?.endereco).trim(),
  );

  function VerifyFormInfos() {
    if (!usuarioDTO.tipo || usuarioDTO.tipo < 1 || usuarioDTO.tipo > 2) {
      return Response.json(
        { msg: "O tipo da conta enviado é inválido!" },
        {
          status: 400,
        },
      );
    }
    if (!usuarioDTO.nome || usuarioDTO.nome.length === 0) {
      return Response.json(
        { msg: "O nome está vázio, preencha o campo nome!" },
        {
          status: 400,
        },
      );
    }
    if (!usuarioDTO.email || usuarioDTO.email.length === 0) {
      return Response.json(
        { msg: "O email está vázio, preencha o campo email!" },
        {
          status: 400,
        },
      );
    } else if (!validator.isEmail(usuarioDTO.email)) {
      return Response.json(
        { msg: "O email está inválido, tente outro!" },
        {
          status: 400,
        },
      );
    }
    if (!usuarioDTO.senha || usuarioDTO.senha.length === 0) {
      return Response.json(
        { msg: "A senha está vázia, preencha o campo senha!" },
        {
          status: 400,
        },
      );
    } else if (usuarioDTO.senha.length < 8) {
      return Response.json(
        { msg: "A senha está pequena, minímo 8 caracteres!" },
        {
          status: 400,
        },
      );
    }
    if (!usuarioDTO.cpf || usuarioDTO.cpf.length === 0) {
      return Response.json(
        { msg: "O CPF está vázio, preencha o campo CPF!" },
        {
          status: 400,
        },
      );
    } else if (usuarioDTO.cpf.length < 11) {
      return Response.json(
        { msg: "O CPF está muito pequeno, minímo de 11 números!" },
        {
          status: 400,
        },
      );
    } else if (usuarioDTO.cpf.length > 11) {
      return Response.json(
        { msg: "O CPF está muito grande, máximo de 11 números!" },
        {
          status: 400,
        },
      );
    }
    if (!usuarioDTO.telefone || usuarioDTO.telefone.length === 0) {
      return Response.json(
        {
          msg: "O telefone está vázio, preencha o campo telefone com números!",
        },
        {
          status: 400,
        },
      );
    }
    if (!usuarioDTO.endereco || usuarioDTO.endereco.length === 0) {
      return Response.json(
        { msg: "O nome está endereço, preencha o campo endereço!" },
        {
          status: 400,
        },
      );
    }
  }

  const verifyResult = VerifyFormInfos();
  if (verifyResult) return verifyResult;

  const [verifyEmail] = await db.query(
    "SELECT id FROM usuarios WHERE email = ?",
    [usuarioDTO.email],
  );
  if (Array.isArray(verifyEmail) && verifyEmail.length > 0) {
    return Response.json(
      { msg: "Este e-mail já foi cadastrado, tente outro!" },
      { status: 409 },
    );
  }

  const [verifyCPF] = await db.query("SELECT id FROM usuarios WHERE cpf = ?", [
    usuarioDTO.cpf,
  ]);
  if (Array.isArray(verifyCPF) && verifyCPF.length > 0) {
    return Response.json(
      { msg: "Este CPF já foi cadastrado, tente outro!" },
      { status: 409 },
    );
  }

  const senha_hash = await bcrypt.hash(usuarioDTO.senha, 10);

  const [result] = await db.query(
    "INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [
      usuarioDTO.tipo,
      usuarioDTO.nome,
      usuarioDTO.email,
      senha_hash,
      usuarioDTO.cpf,
      usuarioDTO.telefone,
      usuarioDTO.endereco,
    ],
  );

  await criarToken(result.insertId);

  return Response.json(
    { msg: "Usuário cadastrado, acesso liberado." },
    {
      status: 200,
    },
  );
}
