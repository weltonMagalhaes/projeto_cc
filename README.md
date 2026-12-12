# projeto-1

Aplicação web construída com **Next.js 16** (App Router), **React 19** e **TypeScript**, estilizada com **TailwindCSS 4**. O projeto está em fase inicial: a estrutura base foi gerada pelo `create-next-app` e as convenções de arquitetura estão definidas em [`CLAUDE.md`](./CLAUDE.md).

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router), `next/font` com Geist e Geist Mono |
| UI | React 19, TailwindCSS 4 (via `@tailwindcss/turbopack`), shadcn/ui (planejado) |
| Formulários e validação | React Hook Form + Zod (planejado) |
| Linguagem | TypeScript 5 |
| Qualidade | ESLint 9 com `eslint-config-next` |

## Pré-requisitos

- Node.js 20 ou superior
- npm (o projeto possui `package-lock.json`; use `npm`)

## Como começar

```bash
# 1. Instalar dependências
npm install

# 2. Subir o servidor de desenvolvimento (http://localhost:3000)
npm run dev
```

Ao clonar o repositório em um ambiente novo, crie o arquivo de variáveis de ambiente a partir do exemplo (quando ele existir):

```bash
cp .env.example .env.local
```

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:3000` |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o servidor a partir do build de produção |
| `npm run lint` | Executa o ESLint |

> **Pendente:** o `CLAUDE.md` define o fluxo `npm run type-check && npm run lint` e `npm run test -- NomeDoArquivo`, mas esses scripts ainda não existem no `package.json`. Adicione-os quando houver checagem de tipos separada e uma suíte de testes configurada.

## Estrutura do projeto

Estado atual:

```
.
├── app/
│   ├── layout.tsx        # Layout raiz: fontes Geist, metadata, <html>/<body>
│   ├── page.tsx          # Página inicial (ainda com o conteúdo padrão)
│   ├── globals.css       # Importa o Tailwind e define variáveis de cor/fonte
│   └── favicon.ico
├── public/               # Assets estáticos (SVGs e imagens)
├── CLAUDE.md             # Instruções e convenções para o Claude Code
├── next.config.ts        # Configuração do Next.js e do loader do Tailwind
├── eslint.config.mjs     # Configuração do ESLint
├── tsconfig.json
└── package.json
```

Estrutura alvo, conforme o `CLAUDE.md` (ainda não criada):

```
app/
  (grupo)/                # Rotas agrupadas por contexto
actions/                  # Server Actions: toda mutação passa por aqui
components/
  ui/                     # Primitivos reutilizáveis (shadcn/ui)
  ...                     # Componentes de feature
lib/                      # Helpers, clients (ex.: Supabase, Stripe) e configurações
types/                    # Tipos globais e schemas Zod compartilhados
middleware.ts             # Na raiz do projeto, não dentro de app/
```

## Convenções

Estas regras estão detalhadas no `CLAUDE.md`; o resumo abaixo serve de referência rápida.

**Arquitetura**

- Usar **Server Components** por padrão. Adicionar `'use client'` apenas quando houver hooks, eventos ou APIs do browser.
- Mutações via **Server Actions** em `actions/`. Nunca acessar o banco diretamente em Client Components.
- `revalidatePath()` e `revalidateTag()` só funcionam em Server Actions e Route Handlers.

**Código**

- Não usar `any`. Para dados desconhecidos, use `unknown` com type guards.
- Imports em ES modules (`import`/`export`). Não usar `require()`.
- Estilização apenas com Tailwind. Sem CSS inline e sem styled-components.
- Novos design tokens devem ser adicionados em `tailwind.config.ts` antes do uso.
- Nomes de arquivo em **kebab-case**; componentes em **PascalCase**.

**Variáveis de ambiente**

- Prefixo `NEXT_PUBLIC_` apenas para valores seguros para o cliente.
- Segredos (chaves de banco e de APIs) só podem ser usados em Server Actions ou Route Handlers.

**Git**

- Branches: `feat/`, `fix/` ou `chore/` seguidos de descrição em kebab-case (ex.: `feat/login-form`).
- Commits em inglês, no imperativo (ex.: `add OAuth callback handler`).

**Antes de concluir uma série de mudanças**

```bash
npm run lint
npm run build
```

## Pontos de atenção

- **Imagens externas** precisam de domínio autorizado em `next.config.ts`, na chave `images.remotePatterns`. Ainda não há essa configuração.
- **Supabase:** no servidor, use `createServerClient` com cookies; no cliente, use `createBrowserClient`. Ainda não há cliente configurado.
- **Configuração experimental:** `next.config.ts` ativa `cacheComponents` e `partialPrefetching`. Ao atualizar o Next.js, confira a documentação dessas opções.
- **Tailwind 4:** o CSS é processado pelo `@tailwindcss/turbopack`, configurado em `next.config.ts`. Não existe `tailwind.config.ts` no momento.
- **Idioma:** `app/layout.tsx` usa `lang="en"` e a metadata ainda é a padrão ("Create Next App"). Ajuste para o idioma e o título do produto quando definidos.

## Deploy

O projeto é compatível com a [Vercel](https://vercel.com/new). Para outros provedores, consulte a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying).

## Documentação de referência

- [Next.js](https://nextjs.org/docs)
- [React](https://react.dev)
- [TailwindCSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [React Hook Form](https://react-hook-form.com) e [Zod](https://zod.dev)
