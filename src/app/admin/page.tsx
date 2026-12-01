import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { db } from "@/db";
import { services } from "@/db/schema";
import { auth } from "@/lib/auth/server";

import { SignOutButton } from "./sign-out-button";

/**
 * Next 16 (Cache Components): a "casca" estática da página (título, botão)
 * é pré-renderizada; o que depende da requisição (sessão, dados do banco)
 * fica dentro de <Suspense> e chega em streaming na hora do acesso.
 */
export default function AdminPage() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Painel do barbeiro</h1>
        <SignOutButton />
      </header>
      <Suspense fallback={<p className="mt-4">Carregando...</p>}>
        <AdminContent />
      </Suspense>
    </main>
  );
}

async function AdminContent() {
  // Só roda numa requisição real (nunca no build): depende de quem acessa.
  await connection();

  // O proxy já redireciona quem não está logado, mas checamos de novo aqui.
  // Defesa em profundidade: nunca confie numa única camada de segurança.
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect("/entrar");

  const allServices = await db
    .select({ id: services.id, name: services.name })
    .from(services);

  return (
    <>
      <p className="mt-4">Logado como {session.user.email}</p>
      <p className="mt-2 text-sm text-gray-600">
        Serviços cadastrados: {allServices.length}
      </p>
    </>
  );
}
