import { sql } from "drizzle-orm";
import { connection } from "next/server";

import { db } from "@/db";

/**
 * Health check: confirma que o app consegue falar com o banco.
 * Útil para monitoramento (ex.: um serviço que acessa essa URL a cada 5 min).
 */
export async function GET() {
  // Sem isso o Next pré-renderiza a rota no build e responde "ok" do cache
  // para sempre, mesmo com o banco fora do ar. Aqui queremos o estado real.
  await connection();

  try {
    await db.execute(sql`select 1`);
    return Response.json({ status: "ok", database: "ok" });
  } catch (error) {
    console.error("Health check falhou:", error);
    return Response.json(
      { status: "error", database: "unreachable" },
      { status: 503 },
    );
  }
}
