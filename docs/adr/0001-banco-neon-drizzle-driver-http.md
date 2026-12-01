# ADR 0001: Banco no Neon, Drizzle como ORM e driver HTTP

- **Status:** aceito
- **Data:** 2026-12-01

## Contexto

O app precisa de um banco relacional para clientes, serviços e agendamentos.
O plano grátis do Supabase do autor já está com 2 projetos ativos (o limite).
A hospedagem do app ainda não foi decidida (Vercel, Cloudflare ou outra).

## Decisão

1. **PostgreSQL no Neon**, região `aws-sa-east-1` (São Paulo), perto dos usuários.
   - Postgres porque a regra central (dois clientes não podem marcar o mesmo
     horário) pode ser garantida pelo próprio banco com `EXCLUDE USING gist`
     sobre intervalos `tstzrange`, sem depender de lock no código.
   - Neon por ter plano grátis com vários projetos, scale-to-zero e
     **branching** do banco, que acompanha o fluxo de branches do Git.
2. **Neon Auth** (Better Auth gerenciado) para login: usuários ficam no schema
   `neon_auth` do mesmo banco, consultáveis com SQL.
3. **Drizzle ORM**: schema em TypeScript, queries tipadas com sintaxe próxima
   do SQL e migrations geradas como arquivos `.sql` revisáveis no PR.
4. **Driver `@neondatabase/serverless` (HTTP)** via `drizzle-orm/neon-http`.
   Cada query é uma requisição HTTPS: funciona em qualquer hospedagem
   serverless, sem esgotar conexões TCP.

## Consequências

- ✅ Sem vendor lock-in pesado: trocar de provedor Postgres = trocar a URL.
- ✅ Migrations versionadas no Git (`drizzle/`).
- ⚠️ O driver HTTP não suporta transações interativas (`BEGIN ... COMMIT` com
  lógica no meio). Ele suporta `batch`/`transaction` de várias queries prontas,
  o que cobre o MVP. Se precisarmos de transações interativas, migramos para
  `node-postgres` (`pg`), recomendado pelo Neon para Vercel Fluid Compute
  quando a hospedagem estiver decidida.
- ⚠️ No plano grátis, o banco "dorme" sem uso; o primeiro acesso depois disso
  leva ~0,5 s a mais.
