# PetAmigo

Landing page institucional de um pet shop (banho e tosa, veterinário, hotelzinho e loja de acessórios para cães e gatos). O objetivo da página é converter visitantes em agendamentos pelo **WhatsApp**.

Construída com **Next.js 16** (App Router), **React 19**, **TypeScript** e **TailwindCSS 4**. As convenções de arquitetura do projeto estão em [`CLAUDE.md`](./CLAUDE.md).

## Tipo de projeto

Site estático de página única (one-page), em português (`pt-BR`), sem backend, banco de dados ou autenticação. A navegação é por âncoras entre as seções.

## Seções da página

| Seção | Componente | Âncora |
| --- | --- | --- |
| Cabeçalho fixo com menu e botão "Agendar" | `components/site-header.tsx` | — |
| Hero com chamada principal e botões de ação | `components/hero.tsx` | — |
| Serviços (banho e tosa, veterinário, hotelzinho, loja) | `components/services.tsx` | `#servicos` |
| Sobre o PetAmigo e números de destaque | `components/about.tsx` | `#sobre` |
| Chamada para contato, endereço e horário | `components/contact-cta.tsx` | `#contato` |
| Rodapé | `components/site-footer.tsx` | — |

A composição fica em `app/page.tsx`; o layout raiz (fontes Geist, `lang="pt-BR"` e metadata de SEO) em `app/layout.tsx`.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16.4 (App Router), `next/font` com Geist e Geist Mono |
| UI | React 19.3, TailwindCSS 4.3 (via `@tailwindcss/turbopack`) |
| Linguagem | TypeScript 5 |
| Qualidade | ESLint 9 com `eslint-config-next` |

React Hook Form, Zod e shadcn/ui constam nas convenções do `CLAUDE.md`, mas **ainda não estão instalados**.

## Pré-requisitos

- Node.js 20 ou superior
- npm (o projeto usa `package-lock.json`)

## Como começar

```bash
npm install
npm run dev     # http://localhost:3000
```

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | Executa o ESLint |

> O `CLAUDE.md` cita `npm run type-check` e `npm run test`, mas esses scripts ainda não existem no `package.json`.

## Estrutura

```
.
├── app/
│   ├── layout.tsx        # Layout raiz: fontes, idioma e metadata
│   ├── page.tsx          # Monta as seções da landing page
│   ├── globals.css       # Tailwind, tema claro/escuro e cores da marca
│   └── favicon.ico
├── components/           # Componentes de seção (kebab-case, exports em PascalCase)
├── public/               # Assets estáticos
├── next.config.ts        # cacheComponents, partialPrefetching e loader do Tailwind
├── eslint.config.mjs
├── CLAUDE.md             # Convenções para o Claude Code
└── AGENTS.md             # Regras para agentes (gerado pelo Next.js)
```

## Identidade visual

Os design tokens ficam em `app/globals.css`, dentro de `@theme` (Tailwind 4, sem `tailwind.config.ts`):

| Token | Cor | Uso |
| --- | --- | --- |
| `primary` / `primary-dark` | `#f97316` / `#c2410c` | Botões, destaques e seção de contato |
| `secondary` / `secondary-dark` / `secondary-light` | `#14b8a6` / `#0f766e` / `#ccfbf1` | Selo do hero e botão secundário |
| `cream` | `#fff7ed` | Fundo das seções Hero e Sobre |

## Personalização

Antes de publicar, troque os dados de exemplo:

- **WhatsApp:** o número `5511999999999` é um placeholder, em `components/hero.tsx` e `components/contact-cta.tsx`.
- **Endereço e horário:** `components/contact-cta.tsx`.
- **Números de destaque (anos, pets atendidos, avaliação):** `components/about.tsx`.
- **Serviços:** lista `services` em `components/services.tsx`.
- **Imagens:** o hero usa emojis no lugar de fotos. Para imagens externas, autorize o domínio em `images.remotePatterns` no `next.config.ts`.

## Convenções

Detalhes completos no [`CLAUDE.md`](./CLAUDE.md).

- Server Components por padrão; `'use client'` só com hooks, eventos ou APIs do browser.
- Sem `any` explícito: use `unknown` com type guard.
- Estilização apenas com Tailwind, sem CSS inline.
- Arquivos em kebab-case, componentes em PascalCase.
- Branches `feat/`, `fix/`, `chore/`; commits em inglês, no imperativo.

Antes de concluir uma série de mudanças, rode `npm run lint` e `npm run build`.

## Pontos de atenção

- **Next.js 16:** esta versão tem mudanças que quebram APIs anteriores. Consulte `node_modules/next/dist/docs/` antes de escrever código (veja `AGENTS.md`).
- **Configuração experimental:** `next.config.ts` ativa `cacheComponents` e `partialPrefetching`. Revise ao atualizar o Next.js.
- **Tema escuro:** `globals.css` troca `background` e `foreground` conforme `prefers-color-scheme`. Os componentes usam cores fixas (`bg-white`, `bg-cream`, `text-zinc-*`), então o visual das seções não acompanha o tema escuro.

## Deploy

Compatível com a [Vercel](https://vercel.com/new). Para outros provedores, veja a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying).
