import { auth } from "@/lib/auth/server";

/**
 * Roda antes de cada requisição (no Next 16 o antigo "middleware" virou "proxy").
 * Quem não está logado e tenta abrir uma página protegida vai para /entrar.
 *
 * Tudo é protegido por padrão; liberamos explicitamente o que é público.
 * É mais seguro assim: esquecer de listar uma rota a deixa fechada, não aberta.
 */
export default auth.middleware({
  loginUrl: "/entrar",
  publicRoutes: ["/", "/entrar", "/api/health"],
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
