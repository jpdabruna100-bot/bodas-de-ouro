-- ============================================================================
-- Migration: Bodas de Ouro — Salomão & Rosângela (RSVP)
-- Tabela public.confirmacoes, RLS e RPCs administrativas SECURITY DEFINER
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.confirmacoes (
  id uuid primary key default gen_random_uuid(),
  nome_principal text not null check (char_length(trim(nome_principal)) > 0),
  acompanhantes integer not null default 0 check (acompanhantes >= 0 and acompanhantes <= 30),
  total_pessoas integer generated always as (1 + acompanhantes) stored,
  created_at timestamptz not null default now()
);

comment on table public.confirmacoes is 'Confirmações de presença (RSVP) das Bodas de Ouro de Salomão & Rosângela.';

create index if not exists confirmacoes_created_at_idx
  on public.confirmacoes (created_at desc);

-- Ativar Row Level Security (RLS)
alter table public.confirmacoes enable row level security;

-- Política pública apenas para INSERT (convidados não podem listar nem excluir registros)
drop policy if exists "Permitir confirmacao publica" on public.confirmacoes;
create policy "Permitir confirmacao publica"
  on public.confirmacoes
  for insert
  to anon, authenticated
  with check (true);

-- Garantir permissões mínimas na tabela
revoke all on table public.confirmacoes from anon, authenticated;
grant insert on table public.confirmacoes to anon, authenticated;

-- ============================================================================
-- Função SECURITY DEFINER: listar_confirmacoes(senha_admin text)
-- Valida a senha do organizador antes de retornar os registros ordenados.
-- ============================================================================
create or replace function public.listar_confirmacoes(senha_admin text)
returns table (
  id uuid,
  nome_principal text,
  acompanhantes integer,
  total_pessoas integer,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if senha_admin is distinct from '50anos' then
    raise exception 'Senha administrativa inválida.'
      using errcode = '28000';
  end if;

  return query
  select
    c.id,
    c.nome_principal,
    c.acompanhantes,
    c.total_pessoas,
    c.created_at
  from public.confirmacoes c
  order by c.created_at desc;
end;
$$;

-- ============================================================================
-- Função SECURITY DEFINER: excluir_confirmacao(registro_id uuid, senha_admin text)
-- Valida a senha do organizador antes de excluir um registro duplicado/inválido.
-- ============================================================================
create or replace function public.excluir_confirmacao(registro_id uuid, senha_admin text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if senha_admin is distinct from '50anos' then
    raise exception 'Senha administrativa inválida.'
      using errcode = '28000';
  end if;

  delete from public.confirmacoes
  where id = registro_id;

  return found;
end;
$$;

-- Permissões de execução das RPCs para o papel público (protegidas pela senha interna)
revoke all on function public.listar_confirmacoes(text) from public;
revoke all on function public.excluir_confirmacao(uuid, text) from public;
grant execute on function public.listar_confirmacoes(text) to anon, authenticated;
grant execute on function public.excluir_confirmacao(uuid, text) to anon, authenticated;
