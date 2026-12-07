import { type FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Download,
  Eye,
  EyeOff,
  Home,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { EVENT_INFO } from '../constants/event';
import {
  excluirConfirmacao,
  isSupabaseConfigured,
  listarConfirmacoes,
} from '../lib/supabase';
import type { Confirmacao } from '../types/rsvp';
import { exportConfirmacoesToCsv, formatDateTimeBr } from '../utils/csv';

const SESSION_KEY = 'bodas_admin_password';

function normalizeName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

export function AdminPage() {
  const [senhaInput, setSenhaInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [senhaAutenticada, setSenhaAutenticada] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY);
    } catch {
      return null;
    }
  });

  const [confirmacoes, setConfirmacoes] = useState<Confirmacao[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [busca, setBusca] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const carregarLista = useCallback(async (senha: string, persist = true) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const dados = await listarConfirmacoes(senha);
      const ordenados = [...dados].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      setConfirmacoes(ordenados);
      setSenhaAutenticada(senha);
      if (persist) {
        try {
          sessionStorage.setItem(SESSION_KEY, senha);
        } catch {
          // Ignora erro de storage em modo privado restrito
        }
      }
    } catch (err) {
      setSenhaAutenticada(null);
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch {
        // Ignora erro de storage
      }
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao autenticar no painel.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (senhaAutenticada && isSupabaseConfigured) {
      void carregarLista(senhaAutenticada, false);
    }
    // Executa apenas na montagem caso já exista sessão ativa
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!senhaInput.trim()) {
      setErrorMessage('Informe a senha de acesso.');
      return;
    }
    await carregarLista(senhaInput.trim());
  }

  function handleLogout() {
    setSenhaAutenticada(null);
    setSenhaInput('');
    setConfirmacoes([]);
    setBusca('');
    setPendingDeleteId(null);
    setErrorMessage(null);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignora erro de storage
    }
  }

  async function handleConfirmDelete(id: string) {
    if (!senhaAutenticada) return;
    setDeletingId(id);
    setErrorMessage(null);

    try {
      const removed = await excluirConfirmacao(id, senhaAutenticada);
      if (removed) {
        setConfirmacoes((prev) => prev.filter((item) => item.id !== id));
      }
      setPendingDeleteId(null);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Não foi possível excluir o registro.',
      );
    } finally {
      setDeletingId(null);
    }
  }

  const kpis = useMemo(() => {
    const totalCadastros = confirmacoes.length;
    const totalAcompanhantes = confirmacoes.reduce(
      (acc, item) => acc + item.acompanhantes,
      0,
    );
    const totalPessoas = confirmacoes.reduce(
      (acc, item) => acc + item.total_pessoas,
      0,
    );

    return { totalPessoas, totalCadastros, totalAcompanhantes };
  }, [confirmacoes]);

  const duplicateNames = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of confirmacoes) {
      const key = normalizeName(item.nome_principal);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const duplicated = new Set<string>();
    for (const [key, count] of counts.entries()) {
      if (count > 1) duplicated.add(key);
    }
    return duplicated;
  }, [confirmacoes]);

  const confirmacoesFiltradas = useMemo(() => {
    const termo = normalizeName(busca);
    if (!termo) return confirmacoes;
    return confirmacoes.filter((item) =>
      normalizeName(item.nome_principal).includes(termo),
    );
  }, [confirmacoes, busca]);

  // Tela de Login do Organizador
  if (!senhaAutenticada) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#FAF7F0] px-4 py-10">
        <div className="ivory-card w-full max-w-md rounded-3xl border border-[#D4AF37]/40 p-7 sm:p-9">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#FAF4E1] text-[#B8860B]">
              <Lock className="h-6 w-6" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
              {EVENT_INFO.fullTitle}
            </p>
            <h1
              className="mt-1 text-2xl font-semibold text-[#4A3B22] sm:text-3xl"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Painel do Organizador
            </h1>
            <p className="mt-2 text-sm text-[#6E5C3E]">
              Digite a senha administrativa para consultar a lista de confirmações.
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/60 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                Configure <code className="rounded bg-amber-100 px-1">VITE_SUPABASE_URL</code>{' '}
                e <code className="rounded bg-amber-100 px-1">VITE_SUPABASE_ANON_KEY</code>{' '}
                no arquivo <code className="rounded bg-amber-100 px-1">.env</code> para acessar os dados.
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="senha-admin"
                className="block text-sm font-semibold text-[#4A3B22]"
              >
                Senha de Acesso
              </label>
              <div className="relative mt-1.5">
                <input
                  id="senha-admin"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Digite a senha"
                  value={senhaInput}
                  onChange={(e) => {
                    setSenhaInput(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  disabled={isLoading}
                  className="block min-h-[48px] w-full rounded-xl border border-[#D4AF37]/50 bg-white py-3 pl-4 pr-11 text-base text-[#4A3B22] placeholder:text-[#A49375] focus:border-[#B8860B] focus:outline-none focus:ring-3 focus:ring-[#D4AF37]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-[#8C744A] hover:text-[#4A3B22]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading || !isSupabaseConfigured}
              className="gold-button inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verificando...</span>
                </>
              ) : (
                <span>Entrar no Painel</span>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C744A] transition-colors hover:text-[#4A3B22]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar para o convite</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Painel Autenticado
  return (
    <div className="min-h-dvh bg-[#FAF7F0] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Cabeçalho do Painel */}
        <header className="ivory-card flex flex-col gap-4 rounded-2xl border border-[#D4AF37]/35 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8860B]">
              {EVENT_INFO.fullTitle} • {EVENT_INFO.couple}
            </p>
            <h1
              className="mt-1 text-2xl font-semibold text-[#4A3B22] sm:text-3xl"
              style={{ fontFamily: 'var(--font-serif-display)' }}
            >
              Lista de Confirmações
            </h1>
            <p className="mt-0.5 text-xs text-[#766345] sm:text-sm">
              {EVENT_INFO.dateTimeDisplay} — {EVENT_INFO.venueName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D4AF37]/45 bg-white px-3.5 py-2 text-xs font-semibold text-[#4A3B22] transition-colors hover:bg-[#FAF4E1]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Convite</span>
            </Link>

            <button
              type="button"
              onClick={() => void carregarLista(senhaAutenticada, false)}
              disabled={isLoading}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#D4AF37]/45 bg-white px-3.5 py-2 text-xs font-semibold text-[#4A3B22] transition-colors hover:bg-[#FAF4E1] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
              />
              <span>Atualizar</span>
            </button>

            <button
              type="button"
              onClick={() => exportConfirmacoesToCsv(confirmacoesFiltradas)}
              disabled={confirmacoesFiltradas.length === 0}
              className="gold-button inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar CSV</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sair</span>
            </button>
          </div>
        </header>

        {/* Cards de KPI */}
        <section
          aria-label="Indicadores de confirmações"
          className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          <div className="ivory-card rounded-2xl border border-[#D4AF37]/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C744A]">
                Total Geral de Pessoas
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#9B7419]">
                <Users className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-[#4A3B22]">
              {kpis.totalPessoas}
            </p>
            <p className="mt-1 text-xs text-[#766345]">
              Convidados principais + acompanhantes
            </p>
          </div>

          <div className="ivory-card rounded-2xl border border-[#D4AF37]/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C744A]">
                Cadastros / Famílias
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#9B7419]">
                <Home className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-[#4A3B22]">
              {kpis.totalCadastros}
            </p>
            <p className="mt-1 text-xs text-[#766345]">
              Envios registrados no formulário
            </p>
          </div>

          <div className="ivory-card rounded-2xl border border-[#D4AF37]/40 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8C744A]">
                Total de Acompanhantes
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#9B7419]">
                <UserPlus className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold tabular-nums text-[#4A3B22]">
              {kpis.totalAcompanhantes}
            </p>
            <p className="mt-1 text-xs text-[#766345]">
              Pessoas extras informadas pelos convidados
            </p>
          </div>
        </section>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Busca e Lista de Confirmações */}
        <section className="ivory-card overflow-hidden rounded-2xl border border-[#D4AF37]/35">
          <div className="flex flex-col gap-3 border-b border-[#D4AF37]/25 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B855B]" />
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar convidado por nome..."
                className="min-h-[44px] w-full rounded-xl border border-[#D4AF37]/45 bg-white py-2.5 pl-10 pr-9 text-sm text-[#4A3B22] placeholder:text-[#A49375] focus:border-[#B8860B] focus:outline-none focus:ring-3 focus:ring-[#D4AF37]/20"
              />
              {busca && (
                <button
                  type="button"
                  onClick={() => setBusca('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-[#8C744A] hover:bg-[#FAF4E1] hover:text-[#4A3B22]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="text-xs font-medium text-[#766345]">
              Exibindo{' '}
              <strong className="font-semibold text-[#4A3B22]">
                {confirmacoesFiltradas.length}
              </strong>{' '}
              de{' '}
              <strong className="font-semibold text-[#4A3B22]">
                {confirmacoes.length}
              </strong>{' '}
              {confirmacoes.length === 1 ? 'registro' : 'registros'}
              {duplicateNames.size > 0 && (
                <span className="ml-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                  {duplicateNames.size}{' '}
                  {duplicateNames.size === 1
                    ? 'nome repetido'
                    : 'nomes repetidos'}
                </span>
              )}
            </p>
          </div>

          {isLoading && confirmacoes.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-[#766345]">
              <Loader2 className="h-7 w-7 animate-spin text-[#B8860B]" />
              <p className="text-sm">Carregando confirmações...</p>
            </div>
          ) : confirmacoesFiltradas.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-base font-medium text-[#4A3B22]">
                {busca
                  ? 'Nenhum convidado encontrado para esta busca.'
                  : 'Nenhuma confirmação registrada ainda.'}
              </p>
              <p className="mt-1 text-sm text-[#766345]">
                {busca
                  ? 'Tente pesquisar por outro nome ou limpe o filtro.'
                  : 'Assim que os convidados confirmarem no convite, os nomes aparecerão aqui.'}
              </p>
            </div>
          ) : (
            <>
              {/* Tabela Desktop */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#D4AF37]/25 bg-[#FAF4E1]/65 text-xs font-semibold uppercase tracking-wider text-[#7A6030]">
                      <th className="px-5 py-3.5">Nome Principal</th>
                      <th className="px-4 py-3.5 text-center">Acompanhantes</th>
                      <th className="px-4 py-3.5 text-center">Total de Pessoas</th>
                      <th className="px-4 py-3.5">Data / Hora</th>
                      <th className="px-5 py-3.5 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D4AF37]/20">
                    {confirmacoesFiltradas.map((item) => {
                      const isDup = duplicateNames.has(
                        normalizeName(item.nome_principal),
                      );
                      const isConfirming = pendingDeleteId === item.id;
                      const isDeleting = deletingId === item.id;

                      return (
                        <tr
                          key={item.id}
                          className="transition-colors hover:bg-[#FAF7F0]/75"
                        >
                          <td className="px-5 py-3.5 font-medium text-[#4A3B22]">
                            <div className="flex flex-wrap items-center gap-2">
                              <span>{item.nome_principal}</span>
                              {isDup && (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                  Possível duplicidade
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-center tabular-nums text-[#6E5C3E]">
                            {item.acompanhantes}
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className="inline-flex min-w-[2.25rem] justify-center rounded-full bg-[#FAF4E1] px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#9B7419] ring-1 ring-[#D4AF37]/40">
                              {item.total_pessoas}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-xs tabular-nums text-[#766345]">
                            {formatDateTimeBr(item.created_at)}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {isConfirming ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void handleConfirmDelete(item.id)}
                                  disabled={isDeleting}
                                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
                                >
                                  {isDeleting ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                  ) : (
                                    <span>Confirmar</span>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(null)}
                                  disabled={isDeleting}
                                  className="cursor-pointer rounded-lg border border-[#D4AF37]/40 bg-white px-2.5 py-1.5 text-xs font-medium text-[#6E5C3E] hover:bg-[#FAF7F0]"
                                >
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(item.id)}
                                title="Excluir registro"
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Excluir</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Cards Mobile */}
              <div className="divide-y divide-[#D4AF37]/20 md:hidden">
                {confirmacoesFiltradas.map((item) => {
                  const isDup = duplicateNames.has(
                    normalizeName(item.nome_principal),
                  );
                  const isConfirming = pendingDeleteId === item.id;
                  const isDeleting = deletingId === item.id;

                  return (
                    <div key={item.id} className="space-y-2.5 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-[#4A3B22]">
                            {item.nome_principal}
                          </p>
                          <p className="mt-0.5 text-xs text-[#766345]">
                            {formatDateTimeBr(item.created_at)}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FAF4E1] px-2.5 py-1 text-xs font-bold tabular-nums text-[#9B7419] ring-1 ring-[#D4AF37]/40">
                          {item.total_pessoas}{' '}
                          {item.total_pessoas === 1 ? 'pessoa' : 'pessoas'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E5C3E]">
                          <span>
                            Acompanhantes:{' '}
                            <strong className="text-[#4A3B22]">
                              {item.acompanhantes}
                            </strong>
                          </span>
                          {isDup && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                              Possível duplicidade
                            </span>
                          )}
                        </div>

                        {isConfirming ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => void handleConfirmDelete(item.id)}
                              disabled={isDeleting}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white"
                            >
                              {isDeleting ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <span>Confirmar</span>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              disabled={isDeleting}
                              className="cursor-pointer rounded-lg border border-[#D4AF37]/40 bg-white px-2.5 py-1.5 text-xs font-medium text-[#6E5C3E]"
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(item.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Excluir</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
