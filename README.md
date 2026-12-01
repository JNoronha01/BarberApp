# BarberApp 💈

Agendamento online para barbearia: o cliente escolhe serviço, dia e horário pelo celular; o barbeiro gerencia a agenda num painel admin.

> 🚧 Em desenvolvimento: Sprint 0 (fundação).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + TypeScript |
| Estilo | Tailwind CSS 4 |
| Banco | [Neon](https://neon.com) (PostgreSQL 18, região São Paulo) |
| ORM / migrations | [Drizzle](https://orm.drizzle.team) |
| Autenticação | Neon Auth (Better Auth gerenciado) |

As decisões de arquitetura ficam em [`docs/adr/`](docs/adr).

## Rodando localmente

Pré-requisitos: Node.js 22+ e o [Neon CLI](https://neon.com/docs/cli) (`npm i -g neon`).

```bash
npm install
neon login            # abre o navegador
neon env pull         # gera o .env.local com as URLs do banco e do auth
echo "NEON_AUTH_COOKIE_SECRET=$(openssl rand -base64 32)" >> .env.local
npm run db:migrate    # cria as tabelas
npm run dev           # http://localhost:3000
```

Veja `.env.example` para a lista de variáveis.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Checagem de tipos do TypeScript |
| `npm run db:generate` | Gera uma migration a partir do `src/db/schema.ts` |
| `npm run db:migrate` | Aplica as migrations pendentes no banco |
| `npm run db:studio` | Interface visual do banco (Drizzle Studio) |

## Estrutura

```
src/
├── app/
│   ├── admin/            # painel do barbeiro (protegido)
│   ├── entrar/           # login
│   └── api/
│       ├── auth/[...path]/  # proxy para o Neon Auth
│       └── health/          # health check do banco
├── db/
│   ├── schema.ts         # tabelas (fonte da verdade do banco)
│   └── index.ts          # cliente do banco
├── lib/auth/             # auth no servidor e no navegador
└── proxy.ts              # protege as rotas antes de renderizar
drizzle/                  # migrations SQL geradas (versionadas)
scripts/migrate.ts        # aplica as migrations
```

## Convenções

- Commits seguem [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `chore:`...).
- Toda mudança entra por Pull Request; a `main` é sempre deployável.
- Dinheiro em centavos (`integer`), datas em `timestamptz` (UTC no banco).
