# Relatório Técnico de SEO, Search Console, Analytics e Performance — ALVES ELÉTRICA

Este documento consolida a estratégia de **SEO Técnico**, **SEO Local**, **Dados Estruturados (JSON-LD)**, **Conteúdo Editorial**, conexão com **Google Search Console / Google Analytics 4** e avaliação de **Core Web Vitals**.

---

## 1. Mapa de Páginas Otimizadas

| Rota | Foco de Busca / Intenção | Dados Estruturados |
| :--- | :--- | :--- |
| `/` | Eletricista profissional, serviços elétricos, instalações elétricas, manutenção elétrica | `Organization`, `Electrician` |
| `/empresas` | Serviços elétricos para empresas, manutenção elétrica empresarial, eletricista industrial, instalações elétricas comerciais e para galpões | `Organization`, `Electrician`, `BreadcrumbList` |
| `/servicos` | Instalações elétricas, manutenção elétrica, ambientes industriais, galpões, comércios, condomínios, contêineres e residencial | `Organization`, `Electrician`, `ItemList` (`Service`), `BreadcrumbList` |
| `/sobre` | Autoridade de Roberto Gomes e 20 anos de experiência profissional | `Organization`, `Electrician`, `BreadcrumbList` |
| `/projetos` | Portfólio reservado exclusivamente para trabalhos reais e autorizados | `Organization`, `Electrician`, `BreadcrumbList` |
| `/depoimentos` | Avaliações reais e autorizadas de clientes | `Organization`, `Electrician`, `BreadcrumbList` |
| `/conteudos` | Hub editorial (manutenção elétrica, segurança elétrica, instalações comerciais/industriais, preventiva, eficiência energética) | `Organization`, `Electrician`, `BreadcrumbList` |
| `/conteudos/[slug]` | Artigos técnicos futuros (indexados apenas quando `published: true`) | `Article`, `BreadcrumbList` |
| `/contato` | Conversão de orçamentos e atendimento direto | `Organization`, `Electrician`, `BreadcrumbList` |
| `/politica-de-privacidade` | Conformidade LGPD | `BreadcrumbList` |

### Recursos Técnicos Implementados
- **Metadata exclusiva por página** via `buildPageMetadata()` (`src/lib/seo.ts`): `title`, `description`, `keywords`, `canonical` condicional ao domínio oficial, `openGraph` e `twitter` (`summary_large_image`).
- **Open Graph & Twitter Image dinâmicos:** `src/app/opengraph-image.tsx` e `src/app/twitter-image.tsx` geram automaticamente card `1200×630` na identidade azul-escuro, amarelo e branco.
- **Sitemap XML dinâmico (`src/app/sitemap.ts`):** inclui todas as páginas institucionais e publica automaticamente novos artigos quando ativados em `src/content/articles.ts`.
- **Robots.txt seguro (`src/app/robots.ts`):** bloqueia rastreamento (`Disallow: /`) enquanto `NEXT_PUBLIC_ALLOW_INDEXING=false` (evitando indexação de URLs temporárias `.vercel.app`) e libera rastreamento + `Sitemap` ao ativar o domínio oficial.
- **SEO Local sem páginas artificiais:** quando `NEXT_PUBLIC_SERVICE_REGION` é preenchido pelo proprietário, a região confirmada é incorporada naturalmente nas descriptions e no campo `areaServed` do JSON-LD, **sem criar páginas-porta (doorway pages) para cidades não atendidas**.

---

## 2. Política de Dados Estruturados (Zero Dados Inventados)

Os schemas em `src/lib/structured-data.ts` obedecem rigorosamente às diretrizes do Google:

- **Incluídos com fatos verificados:** `Organization`, `Electrician` (subtipo de `LocalBusiness`), `Service` (`ItemList`), `BreadcrumbList` e `Article` (para artigos futuros).
- **Incluídos condicionalmente (somente quando configurados via `.env`):** `url`, `telephone`, `email`, `areaServed`, `openingHours`.
- **Intencionalmente omitidos (nunca inventados):** endereço comercial/residencial (`PostalAddress`), coordenadas (`GeoCoordinates`), CNPJ (`taxID`), avaliações (`AggregateRating`), número de funcionários (`numberOfEmployees`) e certificações.
- **Privacidade:** o endereço residencial do proprietário **nunca** deve ser publicado no site ou no JSON-LD.

---

## 3. Como Conectar ao Google Search Console

Assim que o domínio oficial (ex.: `https://alveseletrica.com.br`) estiver conectado na Vercel:

1. **Ative o domínio e a indexação nas variáveis de ambiente da Vercel:**
   - `NEXT_PUBLIC_SITE_URL=https://seudominio.com.br`
   - `NEXT_PUBLIC_ALLOW_INDEXING=true`
   - Faça um novo deploy de produção.
2. **Adicione a propriedade no [Google Search Console](https://search.google.com/search-console):**
   - **Opção recomendada (Propriedade de Domínio):** copie o registro `TXT` fornecido pelo Google e adicione no DNS do seu registrador (ex.: Registro.br / Cloudflare / Vercel DNS).
   - **Opção alternativa (Prefixo do URL via Meta Tag):** copie apenas o token de verificação e configure `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` na Vercel. O arquivo `src/app/layout.tsx` já injeta automaticamente `<meta name="google-site-verification" ... />`.
3. **Envie o Sitemap:**
   - No menu **Sitemaps**, informe `sitemap.xml` e clique em **Enviar**.
4. **Inspecione as URLs prioritárias:**
   - Use **Inspeção de URL** para testar `/`, `/empresas`, `/servicos` e `/contato` e solicitar a indexação inicial.
5. **Perfil da Empresa no Google (SEO Local seguro):**
   - Ao cadastrar a Alves Elétrica no Google Business Profile, configure como **Empresa de área de cobertura (sem endereço físico exibido)**, informando apenas as cidades realmente atendidas — protegendo integralmente o endereço residencial do proprietário.

---

## 4. Como Ativar o Google Analytics 4 (Opcional)

O componente `src/components/analytics/GoogleAnalytics.tsx` não carrega nenhum script por padrão (impacto zero em desempenho e privacidade). Caso Roberto aprove o uso do GA4:

1. Crie uma propriedade GA4 e obtenha o **ID de métrica** (`G-XXXXXXXXXX`).
2. Configure na Vercel:
   - `NEXT_PUBLIC_ENABLE_ANALYTICS=true`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
3. Atualize a `/politica-de-privacidade` informando o uso de métricas de audiência e, se necessário, adicione banner de consentimento de cookies antes de habilitar coleta em produção.

---

## 5. Avaliação de Performance e Core Web Vitals

| Métrica / Fator | Estratégia Aplicada no Projeto | Resultado Arquitetural |
| :--- | :--- | :--- |
| **LCP (Largest Contentful Paint)** | Imagem do Hero com `next/image`, `priority`, `sizes="100vw"` e formatos `AVIF`/`WebP` automáticos; geração estática (SSG) de todas as páginas institucionais. | Renderização imediata sem bloqueio de JS nem consulta de banco no carregamento. |
| **INP (Interaction to Next Paint)** | Páginas institucionais renderizadas como **React Server Components** (`~164 B` a `182 B` de JS específico por rota); client JS isolado apenas em `Header`, `FloatingWhatsApp`, `ProjectsSection` e `ContactForm`. | Interações instantâneas em dispositivos móveis. |
| **CLS (Cumulative Layout Shift)** | Fontes Google self-hosted via `next/font/google` com `display: "swap"`; todas as imagens dentro de contêineres com proporção fixa (`aspect-[16/10]`, `aspect-[4/3]`). | Layout estável (`CLS ≈ 0`). |
| **Otimização de Imagens** | `next.config.ts` habilita `image/avif` e `image/webp`; imagens abaixo da dobra usam lazy loading nativo do `next/image`. | Redução expressiva de transferência em redes móveis. |
| **JavaScript Desnecessário** | Zero bibliotecas de animação pesadas, zero SDKs de banco/e-mail no bundle cliente e GA4 desativado por padrão. | Bundle compartilhado enxuto (~103 kB). |
