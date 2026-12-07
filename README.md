# Bodas de Ouro — Salomão & Rosângela (RSVP)

Aplicação web mobile-first em **React + Vite + TypeScript + Tailwind CSS + Supabase** para confirmação de presença (RSVP) nas Bodas de Ouro de **Salomão & Rosângela** (Sábado, 19 de Dezembro de 2026 às 18h).

## Funcionalidades

- **Convite e Confirmação (`/`)**:
  - Identidade visual creme suave (`#FAF7F0`), cartões branco marfim com detalhes em dourado (`#D4AF37` / `#B8860B`) e tipografia festiva (`Playfair Display`, `Great Vibes`, `Cormorant Garamond` e `Inter`).
  - Formulário rápido com **Nome Principal** e seletor de **Acompanhantes** (`0` a `30`) com resumo dinâmico em tempo real.
  - Tela de agradecimento com resumo da confirmação, botão **Salvar na Agenda** (download de arquivo `.ics` para 19/12/2026 das 18h às 21h) e botão **Como Chegar** (Google Maps).
- **Painel do Organizador (`/admin`)**:
  - Acesso protegido por senha (padrão: `50anos`, validada no banco via função RPC `SECURITY DEFINER`).
  - Cards de KPI: **Total Geral de Pessoas Confirmadas**, **Cadastros/Famílias** e **Total de Acompanhantes**.
  - Busca por nome, indicação de possíveis duplicidades, ordenação por data mais recente, exclusão com confirmação e **Exportar CSV** com BOM UTF-8 para abrir com acentos no Excel.
- **Prévia para WhatsApp**:
  - Meta tags Open Graph em `index.html` apontando para `/convite-og.jpg` na pasta `public/`.

## Configuração do Supabase

1. Crie um projeto no [Supabase](https://supabase.com/).
2. No **SQL Editor** do painel do Supabase, execute o conteúdo do arquivo:
   `supabase/migrations/20261207000000_create_confirmacoes.sql`
3. Copie `.env.example` para `.env` e preencha com as credenciais do seu projeto:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica-aqui
```

> Para alterar a senha administrativa padrão (`50anos`), basta ajustar a condição nas funções `listar_confirmacoes` e `excluir_confirmacao` na migration SQL.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```
