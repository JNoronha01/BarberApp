import { createNeonAuth } from "@neon/auth/next/server";

/**
 * Auth no servidor (Neon Auth = Better Auth gerenciado pelo Neon).
 *
 * Usuários e sessões ficam no schema `neon_auth` do nosso próprio banco.
 * O cookie de sessão é assinado com NEON_AUTH_COOKIE_SECRET, que só existe
 * no servidor (nunca use prefixo NEXT_PUBLIC_ em segredo).
 */
export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
});
