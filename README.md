# ALVES ELÉTRICA — Site Institucional

Site institucional profissional da **ALVES ELÉTRICA — Soluções Elétricas Profissionais**, desenvolvido em **Next.js (App Router)**, **TypeScript** e **Tailwind CSS**, compatível com deploy direto na **Vercel**.

## Stack e Arquitetura

- **Framework:** Next.js (App Router, Server Components + SSG)
- **Linguagem:** TypeScript (`strict: true`)
- **Estilização:** Tailwind CSS v4 com design tokens da identidade visual (`#102B4E`, `#071A30`, `#F5B323`, `#FFFFFF`, `#E9EEF4`)
- **Validação:** Zod (compartilhada entre cliente e `POST /api/contact`)
- **Ícones:** Lucide React

## Como Executar Localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Scripts Disponíveis

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — executa o build de produção
- `npm run lint` — verificação ESLint
- `npm run typecheck` — verificação TypeScript (`tsc --noEmit`)

## Onde Editar Conteúdo e Ativos

| Conteúdo | Arquivo |
| :--- | :--- |
| Dados de contato, WhatsApp, e-mail, região e domínio | `src/config/site.ts` + variáveis de ambiente (`.env.local` baseado em `.env.example`) |
| Logotipo da marca (componente isolado) | `src/components/ui/BrandMark.tsx` |
| Categorias e detalhamento de serviços | `src/content/services.ts` |
| Segmentos e modalidades empresariais | `src/content/corporate.ts` |
| História, trajetória e valores | `src/content/about.ts` |
| Portfólio de projetos reais | `src/content/portfolio.ts` + fotos em `public/images/portfolio/` |
| Depoimentos reais e autorizados | `src/content/testimonials.ts` |

## Separação de Imagens

- `public/images/illustrative/` — imagens exclusivamente ilustrativas do setor elétrico.
- `public/images/portfolio/` — reservada somente para fotografias reais e autorizadas de serviços realizados pela Alves Elétrica.

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` e preencha apenas os canais já definidos pelo proprietário (WhatsApp, e-mail, Resend, Supabase e domínio oficial). Nunca versione `.env.local`.
