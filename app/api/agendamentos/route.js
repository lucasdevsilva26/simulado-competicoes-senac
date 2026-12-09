import { verifyToken } from "../../../lib/auth";
import db from "../../../lib/db";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const [findToken] = await db.query(
    "SELECT usuario_id FROM tokens WHERE tokens.token = ?",
    [token],
  );

  const sessao = await verifyToken();
  if (!Array.isArray(findToken) || findToken.length === 0 || !sessao) {
    return Response.json(
      { msg: "Acesso negado!", reload: true },
      { status: 401 },
    );
  }

  const [searchProfissionais] = await db.query(
    `SELECT
    consultas.id,
    usuarios.id AS profissional_id, 
    usuarios.nome AS profissional_nome, 
    consultas.tipo_consulta
    FROM consultas INNER JOIN usuarios ON consultas.profissional_id = usuarios.id`,
  );

  return Response.json({ profissionais: searchProfissionais }, { status: 200 });
}

export async function POST(request) {
  const body = await request.json();
  const profissional_id = body?.profissional_id;

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const [findToken] = await db.query(
    "SELECT usuario_id FROM tokens WHERE tokens.token = ?",
    [token],
  );

  const sessao = await verifyToken();
  if (!Array.isArray(findToken) || findToken.length === 0 || !sessao) {
    return Response.json(
      { msg: "Acesso negado!", reload: true },
      { status: 401 },
    );
  }

  const [searchConsulta] = await db.query(
    `SELECT
    consultas.id,
    consultas.valor,
    consultas.endereco,
    consultas.data_consulta
    FROM consultas INNER JOIN usuarios ON consultas.profissional_id = usuarios.id WHERE consultas.profissional_id = ?`,
    [profissional_id],
  );
  console.log(searchConsulta);
  if (!Array.isArray(searchConsulta) || searchConsulta.length === 0) {
    return Response.json({ consultas: [] }, { status: 200 });
  }

  return Response.json({ consultas: searchConsulta }, { status: 200 });
}
