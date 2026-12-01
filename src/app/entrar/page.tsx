"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { authClient } from "@/lib/auth/client";

type Mode = "sign-in" | "sign-up";

/** Mensagens em português para os códigos de erro do Better Auth. */
function translateAuthError(code?: string): string {
  switch (code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return "E-mail ou senha incorretos.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "Já existe uma conta com este e-mail.";
    case "PASSWORD_TOO_SHORT":
      return "A senha precisa ter pelo menos 8 caracteres.";
    default:
      return "Não foi possível entrar. Tente de novo.";
  }
}

/**
 * Login do barbeiro (painel admin).
 * Provisório: no próximo passo restringimos quem pode virar admin.
 */
export default function SignInPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("sign-in");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const name = String(form.get("name") ?? "");

    // O SDK pode tanto RETORNAR { error } quanto LANÇAR uma exceção
    // (ex.: senha errada vira throw). Tratamos os dois, e o `finally`
    // garante que o botão nunca fica travado em "Aguarde...".
    try {
      const { error } =
        mode === "sign-in"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ email, password, name });

      if (error) {
        setError(translateAuthError(error.code));
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      // O erro lançado guarda o código original do Better Auth em `err.error.code`.
      const code = (err as { error?: { code?: string } })?.error?.code;
      setError(translateAuthError(code));
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">
        {mode === "sign-in" ? "Entrar" : "Criar conta"}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {mode === "sign-up" && (
          <input
            name="name"
            placeholder="Nome"
            required
            className="rounded border px-3 py-2"
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="E-mail"
          autoComplete="email"
          required
          className="rounded border px-3 py-2"
        />
        <input
          name="password"
          type="password"
          placeholder="Senha"
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          minLength={8}
          required
          className="rounded border px-3 py-2"
        />

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-3 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Aguarde..." : mode === "sign-in" ? "Entrar" : "Criar conta"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => setMode(mode === "sign-in" ? "sign-up" : "sign-in")}
        className="text-sm underline"
      >
        {mode === "sign-in" ? "Não tem conta? Criar" : "Já tem conta? Entrar"}
      </button>
    </main>
  );
}
