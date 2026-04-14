# sysauth — OAuth com Provedor Real (Auth.js / NextAuth)

Objetivo: autenticar usando um provedor (GitHub ou Google) sem lidar com senha local. O provedor **não entrega a senha**; ele entrega um fluxo OAuth (authorization code) que vira tokens/profile e, a partir disso, criamos/atualizamos o usuário local.

## 1) Configurar o provedor (GitHub OU Google)

### GitHub

1. Crie um OAuth App (Developer settings → OAuth Apps).
2. Configure:
	- **Homepage URL**: `http://localhost:3000`
	- **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
3. Copie **Client ID** e gere **Client Secret**.

### Google

1. Crie um OAuth Client (Google Cloud Console → APIs & Services → Credentials).
2. Configure em “Authorized redirect URIs”:
	- `http://localhost:3000/api/auth/callback/google`
3. Copie **Client ID** e **Client Secret**.

## 2) Variáveis de ambiente

1. Copie o arquivo `.env.local.example` para `.env.local`.
2. Preencha:
	- `NEXTAUTH_URL=http://localhost:3000`
	- `NEXTAUTH_SECRET=...`
	- `GITHUB_ID`/`GITHUB_SECRET` e/ou `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`

Se ao clicar em **Entrar** aparecer erro, quase sempre é porque faltou configurar `.env.local` com as credenciais do provedor (ou o redirect URI não bate).

Para gerar um `NEXTAUTH_SECRET` forte:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 3) Rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## 4) O que testar (segurança)

1. Clique em **Entrar** e autentique no provedor.
2. Acesse `/protected`.
3. Clique em **Sair**.
4. Tente acessar `/protected` novamente — deve redirecionar para `/`.

## Persistência local (simulada)

O “banco local” é um JSON em `data/users.json` (cria/atualiza usuário no callback `signIn`).

## Arquitetura (arquivos principais)

- `src/app/api/auth/[...nextauth]/route.ts`: endpoint do NextAuth (handshake)
- `src/lib/auth.ts`: configuração + callbacks (`signIn`, `jwt`, `session`)
- `src/lib/userStore.ts`: persistência local em JSON (upsert)
- `src/components/LoginButton.tsx`: botão de login
- `src/components/AuthHeader.tsx`: cabeçalho que usa `useSession` (foto/nome/id e sign out)
- `src/app/protected/page.tsx`: rota sensível (protegida via `getServerSession`)
