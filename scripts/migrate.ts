/**
 * Aplica as migrations da pasta ./drizzle no banco.
 *
 * Uso: npm run db:migrate
 *
 * O Drizzle registra cada migration aplicada na tabela
 * drizzle.__drizzle_migrations, então rodar de novo é seguro:
 * só as migrations novas são executadas.
 */
import { config } from "dotenv";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";

config({ path: ".env.local" });

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED;
  if (!url) throw new Error("DATABASE_URL_UNPOOLED não definida.");

  await migrate(drizzle(neon(url)), { migrationsFolder: "./drizzle" });
  console.log("✔ Migrations aplicadas");
}

main().catch((error) => {
  console.error("✖ Falha ao aplicar migrations:", error);
  process.exit(1);
});
