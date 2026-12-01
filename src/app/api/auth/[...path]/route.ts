import { auth } from "@/lib/auth/server";

// Rota "catch-all": /api/auth/sign-in, /api/auth/get-session, etc.
// Tudo é repassado ao Neon Auth.
export const { GET, POST, PUT, PATCH, DELETE } = auth.handler();
