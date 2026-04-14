"use client";

import { getProviders, signIn } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";

export function LoginButton() {
  const [providerCount, setProviderCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    getProviders()
      .then((providers) => {
        if (cancelled) return;
        setProviderCount(providers ? Object.keys(providers).length : 0);
      })
      .catch(() => {
        if (cancelled) return;
        setProviderCount(0);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const disabled = useMemo(() => providerCount === 0, [providerCount]);

  return (
    <button
      type="button"
      onClick={() => signIn()}
      disabled={disabled}
      className={
        disabled
          ? "cursor-not-allowed rounded-md border border-black/[.08] px-4 py-2 text-sm font-medium text-zinc-600 dark:border-white/[.145] dark:text-zinc-400"
          : "rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background"
      }
      title={
        disabled
          ? "Configure .env.local com GITHUB_ID/GITHUB_SECRET ou GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET"
          : undefined
      }
    >
      {providerCount === null ? "Carregando…" : disabled ? "Falta configurar OAuth" : "Entrar"}
    </button>
  );
}
