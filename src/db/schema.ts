import {
  boolean,
  check,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/**
 * Serviços oferecidos pela barbearia (corte, corte + barba, ...).
 *
 * - Dinheiro sempre em CENTAVOS (integer): R$ 35,00 => 3500.
 *   Float gera erro de arredondamento (0.1 + 0.2 !== 0.3).
 * - `active` em vez de DELETE: um serviço que já teve agendamentos
 *   não pode sumir do histórico, só deixa de aparecer para novos clientes.
 */
export const services = pgTable(
  "services",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    priceCents: integer("price_cents").notNull(),
    durationMin: integer("duration_min").notNull(),
    active: boolean("active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    // Regras de negócio garantidas pelo próprio banco, não só pelo código.
    check("services_price_non_negative", sql`${table.priceCents} >= 0`),
    check("services_duration_positive", sql`${table.durationMin} > 0`),
  ],
);

export type Service = typeof services.$inferSelect;
export type NewService = typeof services.$inferInsert;
