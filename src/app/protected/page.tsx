import { getServerSession } from "next-auth/next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthHeader } from "@/components/AuthHeader";
import { authOptions } from "@/lib/auth";

export default async function ProtectedPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
  }

  return (
    <div className="flex min-h-full flex-col">
      <AuthHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold">Rota protegida</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Se você fez sign out, esta página deve ficar inacessível.
        </p>

        <div className="mt-6 rounded-md border border-black/[.08] p-4 dark:border-white/[.145]">
          <div className="text-sm">Sessão ativa para:</div>
          <div className="mt-2 text-sm">Nome: {session.user?.name ?? "-"}</div>
          <div className="text-sm">Email: {session.user?.email ?? "-"}</div>
          <div className="text-sm">DB id (injetado no callback session): {session.user?.id}</div>
        </div>

        <Link
          href="/"
          className="mt-6 inline-flex rounded-md border border-black/[.08] px-4 py-2 text-sm dark:border-white/[.145]"
        >
          Voltar
        </Link>
      </main>
    </div>
  );
}
