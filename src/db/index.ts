import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL não definida. Rode `neon env pull`.");
}

/**
 * Cliente do banco usado pelo app.
 *
 * Driver HTTP do Neon: cada query é uma requisição HTTPS, sem conexão TCP
 * aberta. Funciona em qualquer hospedagem serverless e não esgota conexões.
 * Usa a URL "pooled" (-pooler), recomendada para apps web.
 */
export const db = drizzle(neon(databaseUrl), { schema });
