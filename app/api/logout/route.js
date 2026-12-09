import db from "../../../lib/db";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const [findToken] = await db.query(
    "SELECT id FROM tokens WHERE tokens.token = ?",
    [token],
  );

  if (!Array.isArray(findToken) || findToken.length === 0) {
    return Response.json({ msg: "Token não foi encontrado!" }, { status: 404 });
  }

  const [deleteToken] = await db.query(
    "DELETE FROM tokens WHERE tokens.id = ?",
    [findToken[0].id],
  );

  return Response.json({ msg: "Token removido com sucesso!" }, { status: 200 });
}
