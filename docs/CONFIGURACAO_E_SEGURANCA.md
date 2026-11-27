# Guia de Configuração e Relatório de Segurança — Captação de Leads (ALVES ELÉTRICA)

Este documento detalha a arquitetura de captação de clientes, as instruções de ativação (WhatsApp Business, Supabase e Resend) e os controles de segurança implementados.

---

## 1. Avaliação Técnica: Supabase e Resend

### Por que armazenar leads no Supabase?
- **Confiabilidade comercial:** e-mails podem atrasar, cair em spam ou falhar por indisponibilidade temporária do provedor. Persistir o lead na tabela `public.leads` garante que nenhuma oportunidade de orçamento se perca.
- **Prontidão para crescimento:** o campo `status` (`novo`, `em_analise`, `contatado`, `orcamento_enviado`, `fechado`, `arquivado`) prepara o terreno para uma futura triagem comercial sem retrabalho de banco.
- **Baixo custo e alta compatibilidade:** o plano gratuito do Supabase atende com folga o volume de um site institucional B2B/B2C e integra nativamente com Next.js + Vercel.

### Por que utilizar Resend para notificações por e-mail?
- API REST simples e moderna, sem necessidade de servidor SMTP ou dependências pesadas.
- Suporte nativo a verificação de domínio com **SPF, DKIM e DMARC**, essencial para que notificações cheguem à caixa de entrada corporativa sem cair em spam.
- Permite configurar `reply_to` com o e-mail do cliente, facilitando a resposta direta por Roberto Gomes.

> **Regra de integridade:** o endpoint `POST /api/contact` **nunca simula envio bem-sucedido**. A resposta `201 Created` (`ok: true`) só é retornada se pelo menos um canal real (Supabase e/ou Resend) concluir a operação com sucesso. Sem canais configurados, a API responde honestamente com `503 Service Unavailable` (`ok: false`).

---

## 2. Instruções de Configuração

### 2.1 WhatsApp Business
1. Defina `NEXT_PUBLIC_WHATSAPP_NUMBER` com o número oficial contendo DDI + DDD + número (apenas dígitos, ex.: `55119...`).
2. Opcionalmente, preencha `NEXT_PUBLIC_PHONE_DISPLAY` para exibição formatada no rodapé e na página `/contato`.
3. Todas as chamadas comerciais (*Solicitar orçamento*, *Falar com um profissional*, *Solicitar atendimento empresarial*) e as 5 mensagens por origem (*residencial, comercial, industrial, contrato de manutenção e outros serviços*) passam a abrir diretamente no `wa.me` com texto pré-preenchido.
4. Central de mensagens editável em `src/config/whatsapp.ts`.

### 2.2 Banco de Dados no Supabase
1. Crie um projeto no [Supabase](https://supabase.com/).
2. No painel do Supabase, acesse **SQL Editor** e execute integralmente o script:
   - `supabase/migrations/001_create_leads_table.sql`
3. Verifique em **Table Editor → `leads` → RLS** que o status está como **Enabled** e que não existem policies liberando leitura ou escrita para `anon` ou `authenticated`.
4. Copie a URL do projeto e a chave `service_role` em **Project Settings → API** e configure nas variáveis privadas do servidor (`.env.local` localmente e **Environment Variables** na Vercel):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

### 2.3 E-mail Transacional via Resend
1. Crie uma conta na [Resend](https://resend.com/).
2. Assim que o domínio oficial da Alves Elétrica estiver ativo, adicione e valide o domínio na Resend configurando os registros DNS (**SPF**, **DKIM** e **DMARC**).
3. Gere uma chave de API com permissão restrita apenas a envio de e-mails (*Sending access*).
4. Configure no servidor (`.env.local` / Vercel):
   - `RESEND_API_KEY`
   - `CONTACT_FROM_EMAIL` (remetente do domínio verificado)
   - `CONTACT_TO_EMAIL` (e-mail comercial que receberá os pedidos de orçamento)

---

## 3. Relatório de Segurança

| Controle | Implementação | Arquivo |
| :--- | :--- | :--- |
| **Proteção da `service_role` key** | Lida exclusivamente em módulo server-side sem prefixo `NEXT_PUBLIC_`; nunca enviada ao bundle do navegador. | `src/lib/integrations/supabase.ts` |
| **Row Level Security (RLS)** | `ENABLE` e `FORCE ROW LEVEL SECURITY` na tabela `public.leads`, combinado com `REVOKE ALL` para `PUBLIC`, `anon` e `authenticated`. Bloqueia 100% de consultas públicas e acessos administrativos sem autenticação. | `supabase/migrations/001_create_leads_table.sql` |
| **Validação Cliente e Servidor** | Schema Zod estrito compartilhado entre formulário e `POST /api/contact` (limites de tamanho, validação de e-mail, dígitos de telefone, enums fechados e consentimento LGPD obrigatório). | `src/lib/contact-schema.ts` |
| **Anti-Spam** | Campo *honeypot* invisível (`website`) + verificação de tempo mínimo de preenchimento humano (`1,5s`), rejeitando bots sem simular sucesso. | `src/lib/security/contact-guard.ts` |
| **Rate Limiting** | Janela deslizante de no máximo **5 requisições a cada 10 minutos por IP**, retornando `429 Too Many Requests` + cabeçalho `Retry-After`. | `src/lib/security/contact-guard.ts` |
| **Bloqueio de Duplicidade** | Travamento do botão durante envio + chave de idempotência + hash SHA-256 (`email + telefone + descrição`) no servidor por 10 minutos (`409 Conflict`). | `src/components/forms/ContactForm.tsx`, `src/lib/security/contact-guard.ts` |
| **Proteção de Payload e Origem** | Exigência de `application/json` (`415`), limite máximo de `16 KB` (`413`), verificação de `Origin` vs `Host` (`403`), bloqueio de método `GET` (`405`) e `Cache-Control: no-store`. | `src/app/api/contact/route.ts` |
| **Sanitização de E-mail (XSS/HTML Injection)** | Escape explícito de caracteres HTML (`&`, `<`, `>`, `"`, `'`) em todos os campos inseridos no template de e-mail. | `src/lib/integrations/resend.ts` |
| **Headers HTTP de Segurança** | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` e `Permissions-Policy` configurados globalmente, com `poweredByHeader: false`. | `next.config.ts` |
| **Conformidade LGPD** | Coleta restrita ao necessário, aviso claro de finalidade no formulário, consentimento expresso obrigatório e página dedicada `/politica-de-privacidade`. | `src/components/forms/ContactForm.tsx`, `src/app/politica-de-privacidade/page.tsx` |

### Observação Arquitetural sobre Rate Limit em Produção Serverless
O rate limit em memória implementado em `contact-guard.ts` oferece proteção imediata por instância serverless com zero dependências extras. Caso o site passe a receber tráfego elevado ou ataques distribuídos em múltiplas regiões da Vercel, recomenda-se acoplar um backend distribuído (ex.: Upstash Redis) e/ou Cloudflare Turnstile no mesmo ponto de guarda (`src/lib/security/contact-guard.ts`).
