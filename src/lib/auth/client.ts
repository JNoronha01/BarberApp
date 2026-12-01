"use client";

import { createAuthClient } from "@neon/auth/next";

/**
 * Auth no navegador. Não recebe URL: conversa com /api/auth do próprio app,
 * que repassa para o Neon. Assim o navegador nunca fala direto com o Neon.
 */
export const authClient = createAuthClient();
