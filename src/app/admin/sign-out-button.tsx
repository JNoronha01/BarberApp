"use client";

import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth/client";

export function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    await authClient.signOut();
    router.push("/entrar");
    router.refresh();
  }

  return (
    <button onClick={handleSignOut} className="text-sm underline">
      Sair
    </button>
  );
}
