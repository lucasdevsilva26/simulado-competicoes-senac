import { cookies } from "next/headers";
import crypto from "node:crypto";
import db from "../lib/db";

export async function criarToken(id) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const newToken = crypto.randomBytes(32).toString("hex");

  async function searchUser() {
    const [userSearch] = await db.query(
      "SELECT id FROM usuarios WHERE usuarios.id = ?",
      [id],
    );

    if (userSearch.length === 0) {
      return false;
    }
    return true;
  }

  if (await searchUser()) {
    const [DeleteToken] = await db.query(
      "DELETE FROM tokens WHERE tokens.token = ?",
      [token],
    );
    const [InsertToken] = await db.query(
      "INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 30 MINUTE))",
      [id, newToken],
    );

    cookieStore.set("token", newToken, {
      httpOnly: true,
      secure: true,
      path: "/",
      maxAge: 86400,
    });

    return true;
  }
  return false;
}

export async function verifyToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const [tokenSearch] = await db.query(
    "SELECT id FROM tokens WHERE tokens.token = ? AND tokens.expirado_em > NOW()",
    [token],
  );

  if (tokenSearch.length === 0) {
    return false;
  }

  return true;
}
