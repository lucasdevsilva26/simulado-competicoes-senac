import { verifyToken } from "../../../lib/auth";
import db from "../../../lib/db";
import { cookies } from "next/headers";

export async function POST(request) {
  const body = await request.json();
  const date = new Date(body?.date);

  if (isNaN(date.getTime())) {
    return Response.json(
      { msg: "Formato de data enviada incorreta!" },
      { status: 400 },
    );
  }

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

  const [searchMarcadores] = await db.query(
    "SELECT * FROM marcadores WHERE usuario_id = ? AND DATE(criado_em) = DATE(?) ",
    [findToken[0].usuario_id, date],
  );

  if (!Array.isArray(searchMarcadores) || searchMarcadores.length === 0) {
    const [setMarcadores] = await db.query(
      "INSERT INTO marcadores(usuario_id, criado_em, atualizado_em) VALUES (?, ?, NOW())",
      [findToken[0].usuario_id, date],
    );

    const [getMarcadores] = await db.query(
      "SELECT * FROM marcadores WHERE usuario_id = ? AND DATE(criado_em) = DATE(?) ",
      [findToken[0].usuario_id, date],
    );

    return Response.json(
      {
        datas: {
          glicemia: getMarcadores[0]?.glicemia,
          pressao_sistolica: getMarcadores[0]?.sistolica,
          pressao_diastolica: getMarcadores[0]?.diastolica,
          peso: getMarcadores[0]?.peso,
        },
      },
      { status: 200 },
    );
  }

  return Response.json(
    {
      datas: {
        glicemia: searchMarcadores[0]?.glicemia,
        pressao_sistolica: searchMarcadores[0]?.sistolica,
        pressao_diastolica: searchMarcadores[0]?.diastolica,
        peso: searchMarcadores[0]?.peso,
      },
    },
    { status: 200 },
  );
}

export async function PUT(request) {
  const body = await request.json();
  const date = new Date(body?.date);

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

  function VerifyFormInfos() {
    if (!body.valor || body.valor.length === 0) {
      return Response.json(
        { msg: "O valor está vázio, preencha o campo do valor!" },
        {
          status: 400,
        },
      );
    }
    if (
      !body.marcador ||
      body.marcador.length === 0 ||
      !Number(body.marcador) ||
      Number(body.marcador) < 1 ||
      Number(body.marcador) > 4
    ) {
      return Response.json(
        { msg: "Marcador Inválido, tente outro!" },
        {
          status: 400,
        },
      );
    }
  }

  const verifyResult = VerifyFormInfos();
  if (verifyResult) return verifyResult;

  const [searchMarcadores] = await db.query(
    "SELECT * FROM marcadores WHERE usuario_id = ? AND DATE(criado_em) = DATE(?)",
    [findToken[0].usuario_id, date],
  );

  if (!Array.isArray(searchMarcadores) || searchMarcadores.length === 0) {
    return Response.json(
      {
        msg: "Marcador não encontrado!",
      },
      { status: 404 },
    );
  }

  const [changeMarcadores] = await db.query(
    `UPDATE marcadores SET ${["glicemia", "sistolica", "diastolica", "peso"][body.marcador - 1]} = ? WHERE usuario_id = ? AND DATE(criado_em) = DATE(?) `,
    [body.valor, findToken[0].usuario_id, date],
  );

  const [getMarcadores] = await db.query(
    "SELECT * FROM marcadores WHERE usuario_id = ? AND DATE(criado_em) = DATE(?)",
    [findToken[0].usuario_id, date],
  );

  return Response.json(
    {
      datas: {
        glicemia: getMarcadores[0]?.glicemia,
        pressao_sistolica: getMarcadores[0]?.sistolica,
        pressao_diastolica: getMarcadores[0]?.diastolica,
        peso: getMarcadores[0]?.peso,
      },
    },
    { status: 200 },
  );
}
