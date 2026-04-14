"use client";

import Image from "next/image";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { LoginButton } from "@/components/LoginButton";

export function AuthHeader() {
  const { data: session, status } = useSession();

  return (
    <header className="w-full border-b border-black/[.08] dark:border-white/[.145]">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm font-semibold">
            sysauth
          </Link>
          <Link href="/protected" className="text-sm text-zinc-600 dark:text-zinc-400">
            /protected
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {status === "loading" ? (
            <span className="text-sm text-zinc-600 dark:text-zinc-400">Carregando…</span>
          ) : session?.user ? (
            <>
              {session.user.image ? (
                <Image
                  src={session.user.image}
                  alt={session.user.name ?? "User"}
                  width={28}
                  height={28}
                  className="rounded-full"
                />
              ) : null}
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-medium">{session.user.name ?? "Sem nome"}</span>
                <span className="text-xs text-zinc-600 dark:text-zinc-400">id: {session.user.id}</span>
              </div>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-md border border-black/[.08] px-3 py-2 text-sm dark:border-white/[.145]"
              >
                Sair
              </button>
            </>
          ) : (
            <LoginButton />
          )}
        </div>
      </div>
    </header>
  );
}
