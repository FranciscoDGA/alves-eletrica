-- ============================================================================
-- ALVES ELÉTRICA — Tabela de Leads de Orçamento (Supabase / PostgreSQL)
-- Arquivo: supabase/migrations/001_create_leads_table.sql
--
-- SEGURANÇA:
-- 1. RLS habilitado e forçado (ENABLE + FORCE ROW LEVEL SECURITY).
-- 2. Todos os privilégios revogados para PUBLIC, anon e authenticated.
-- 3. Nenhuma consulta pública ou acesso administrativo sem autenticação.
-- 4. A inserção ocorre exclusivamente no servidor (Next.js Route Handler)
--    utilizando SUPABASE_SERVICE_ROLE_KEY em variável de ambiente privada.
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(trim(nome)) between 2 and 120),
  empresa text check (empresa is null or char_length(empresa) <= 140),
  telefone text not null check (char_length(trim(telefone)) between 10 and 30),
  email text not null check (char_length(trim(email)) between 5 and 160),
  cidade text not null check (char_length(trim(cidade)) between 2 and 100),
  tipo_cliente text not null check (tipo_cliente in ('pessoa_fisica', 'pessoa_juridica')),
  categoria_servico text not null check (char_length(trim(categoria_servico)) between 2 and 120),
  descricao text not null check (char_length(trim(descricao)) between 10 and 2500),
  prazo_desejado text not null check (char_length(trim(prazo_desejado)) between 2 and 80),
  status text not null default 'novo' check (
    status in (
      'novo',
      'em_analise',
      'contatado',
      'orcamento_enviado',
      'fechado',
      'arquivado'
    )
  ),
  created_at timestamptz not null default now()
);

comment on table public.leads is
  'Solicitações de orçamento da Alves Elétrica. Acesso restrito exclusivamente ao backend (service_role) e futura área administrativa autenticada.';

create index if not exists idx_leads_created_at on public.leads (created_at desc);
create index if not exists idx_leads_status on public.leads (status);

-- Habilita e força Row Level Security
alter table public.leads enable row level security;
alter table public.leads force row level security;

-- Revoga qualquer acesso direto da internet (anon / authenticated / public)
revoke all on table public.leads from public;
revoke all on table public.leads from anon;
revoke all on table public.leads from authenticated;

-- Nenhuma policy permissiva para anon/authenticated é criada intencionalmente.
-- Caso um painel administrativo autenticado seja criado no futuro, conceda
-- SELECT/UPDATE apenas a usuários autenticados validados por role explícita
-- (ex.: auth.jwt() -> 'app_metadata' ->> 'role' = 'admin').
