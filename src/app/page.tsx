import Link from "next/link";
import { AuthHeader } from "@/components/AuthHeader";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 font-sans dark:bg-black">
      <AuthHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold">Integração OAuth (Auth.js / NextAuth)</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Faça login com GitHub/Google.
        </p>

        <div className="mt-6 rounded-md border border-black/[.08] bg-white p-4 dark:border-white/[.145] dark:bg-black">
          <div className="text-sm font-medium">Testes rápidos</div>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
            <li>Clique em Entrar e autentique no provedor.</li>
            <li>Abra a rota protegida.</li>
            <li>Clique em Sair e tente acessar novamente.</li>
          </ol>
        </div>

        <Link
          href="/protected"
          className="mt-6 inline-flex rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background"
        >
          Ir para /protected
        </Link>
      </main>
    </div>
  );
}
