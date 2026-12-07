import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  Loader2,
  Lock,
  MapPin,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react';
import { BotanicalDecor } from '../components/BotanicalDecor';
import { ConfirmationSuccess } from '../components/ConfirmationSuccess';
import { GoldenRings } from '../components/GoldenRings';
import { EVENT_INFO } from '../constants/event';
import { isSupabaseConfigured, salvarConfirmacao } from '../lib/supabase';
import type { ConfirmacaoSubmission } from '../types/rsvp';

export function GuestPage() {
  const [nomePrincipal, setNomePrincipal] = useState('');
  const [acompanhantes, setAcompanhantes] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmacaoSubmission | null>(null);

  const totalPessoas = 1 + acompanhantes;

  const companionText =
    acompanhantes === 1 ? '1 acompanhante' : `${acompanhantes} acompanhantes`;
  const totalText =
    totalPessoas === 1
      ? '1 pessoa confirmada'
      : `${totalPessoas} pessoas confirmadas`;

  function handleDecrease() {
    setAcompanhantes((prev) => Math.max(EVENT_INFO.minCompanions, prev - 1));
  }

  function handleIncrease() {
    setAcompanhantes((prev) => Math.min(EVENT_INFO.maxCompanions, prev + 1));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const nomeLimpo = nomePrincipal.trim();
    if (nomeLimpo.length < 2) {
      setErrorMessage('Por favor, informe seu nome completo para confirmar presença.');
      return;
    }

    setIsSubmitting(true);
    try {
      await salvarConfirmacao(nomeLimpo, acompanhantes);
      setConfirmed({
        nome_principal: nomeLimpo,
        acompanhantes,
        total_pessoas: totalPessoas,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Ocorreu um erro inesperado ao confirmar sua presença.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setConfirmed(null);
    setNomePrincipal('');
    setAcompanhantes(0);
    setErrorMessage(null);
  }

  return (
    <div className="min-h-dvh bg-[#FAF7F0] px-3.5 py-6 sm:px-6 sm:py-10">
      <main className="mx-auto w-full max-w-[560px]">
        {/* Cartão Principal do Convite */}
        <article className="ivory-card relative overflow-hidden rounded-[28px] border border-[#D4AF37]/40 px-6 py-9 sm:px-11 sm:py-12">
          {/* Moldura interna sutil dourada */}
          <div
            className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#D4AF37]/20"
            aria-hidden="true"
          />

          <BotanicalDecor />

          <div className="relative z-10">
            {confirmed ? (
              <div className="py-2">
                <div className="mb-3 flex justify-center">
                  <GoldenRings className="h-20 w-36" />
                </div>
                <ConfirmationSuccess
                  submission={confirmed}
                  onNewConfirmation={handleReset}
                />
              </div>
            ) : (
              <>
                {/* Cabeçalho do Convite */}
                <header className="text-center">
                  <p
                    className="mx-auto max-w-[270px] text-[15px] leading-snug text-[#4A3B22] sm:max-w-[320px] sm:text-lg"
                    style={{ fontFamily: 'var(--font-serif-display)' }}
                  >
                    {EVENT_INFO.header}
                  </p>

                  {/* Alianças Douradas Entrelaçadas */}
                  <div className="my-3 flex justify-center sm:my-4">
                    <GoldenRings className="h-24 w-44 sm:h-28 sm:w-48" />
                  </div>

                  {/* Título: Bodas de Ouro */}
                  <h1
                    className="leading-[0.95] tracking-tight"
                    style={{ fontFamily: 'var(--font-serif-display)' }}
                  >
                    <span className="block text-[42px] font-semibold text-[#4A3B22] sm:text-[54px]">
                      {EVENT_INFO.titleLine1}
                    </span>
                    <span className="mt-0.5 inline-flex items-baseline justify-center gap-2.5">
                      <span className="text-[28px] font-medium text-[#4A3B22] sm:text-[36px]">
                        {EVENT_INFO.titleLine2Prefix}
                      </span>
                      <span className="gold-foil-text text-[54px] font-bold sm:text-[68px]">
                        {EVENT_INFO.titleLine2Highlight}
                      </span>
                    </span>
                  </h1>

                  {/* Nomes do Casal */}
                  <p
                    className="mt-4 text-[40px] leading-tight text-[#4A3B22] sm:mt-5 sm:text-[52px]"
                    style={{ fontFamily: 'var(--font-script)' }}
                  >
                    {EVENT_INFO.couple}
                  </p>

                  {/* Divisor Dourado */}
                  <div className="mx-auto my-4 flex w-40 items-center justify-center gap-2.5 sm:my-5">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#B8860B]/60 to-[#B8860B]" />
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#D4AF37]" />
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#B8860B]/60 to-[#B8860B]" />
                  </div>

                  {/* Versículo Bíblico */}
                  <blockquote
                    className="mx-auto max-w-[360px] text-[19px] italic leading-relaxed text-[#5A482A] sm:text-[21px]"
                    style={{ fontFamily: 'var(--font-serif-body)' }}
                  >
                    “{EVENT_INFO.verseText}”{' '}
                    <cite className="not-italic font-semibold text-[#7A6030]">
                      {EVENT_INFO.verseRef}
                    </cite>
                  </blockquote>
                </header>

                {/* Informações de Data e Local */}
                <section
                  aria-label="Informações do evento"
                  className="mt-7 grid grid-cols-1 gap-3.5 rounded-2xl border border-[#D4AF37]/30 bg-[#FAF7F0]/75 p-4 text-center sm:mt-8 sm:p-5"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B7419]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Local</span>
                    </div>
                    <p
                      className="mt-1 text-base font-semibold text-[#4A3B22] sm:text-lg"
                      style={{ fontFamily: 'var(--font-serif-display)' }}
                    >
                      {EVENT_INFO.venueName}
                    </p>
                    <p className="mt-0.5 text-sm text-[#6E5C3E]">
                      {EVENT_INFO.venueAddress}
                    </p>
                    <a
                      href={EVENT_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/55 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#7D5B14] transition-colors hover:border-[#B8860B] hover:bg-[#FAF4E1]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#B8860B]" />
                      <span>Abrir no Google Maps</span>
                    </a>
                  </div>

                  <div className="mx-auto h-px w-24 bg-[#D4AF37]/30" />

                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B7419]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Data / Horário</span>
                    </div>
                    <p
                      className="mt-1 text-base font-semibold text-[#4A3B22] sm:text-lg"
                      style={{ fontFamily: 'var(--font-serif-display)' }}
                    >
                      {EVENT_INFO.dateTimeDisplay}
                    </p>
                  </div>
                </section>

                {/* Separador para o Formulário RSVP */}
                <div className="my-7 flex items-center gap-3">
                  <span className="h-px flex-1 bg-[#D4AF37]/30" />
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9B7419]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Confirme sua Presença
                  </span>
                  <span className="h-px flex-1 bg-[#D4AF37]/30" />
                </div>

                {/* Alerta caso .env ainda não esteja configurado */}
                {!isSupabaseConfigured && (
                  <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-400/60 bg-amber-50/90 p-3.5 text-left text-xs leading-relaxed text-amber-950"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <div>
                      <strong>Configuração pendente:</strong> defina{' '}
                      <code className="rounded bg-amber-100 px-1 py-0.5">VITE_SUPABASE_URL</code>{' '}
                      e{' '}
                      <code className="rounded bg-amber-100 px-1 py-0.5">VITE_SUPABASE_ANON_KEY</code>{' '}
                      no arquivo <code className="rounded bg-amber-100 px-1 py-0.5">.env</code>{' '}
                      para salvar confirmações no banco.
                    </div>
                  </div>
                )}

                {/* Formulário RSVP */}
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="nome-principal"
                      className="block text-sm font-semibold text-[#4A3B22]"
                    >
                      Nome Completo <span className="text-[#B8860B]">*</span>
                    </label>
                    <input
                      id="nome-principal"
                      name="nome_principal"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Digite seu nome e sobrenome"
                      value={nomePrincipal}
                      onChange={(e) => {
                        setNomePrincipal(e.target.value);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      disabled={isSubmitting}
                      className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-[#D4AF37]/50 bg-white px-4 py-3 text-base text-[#4A3B22] placeholder:text-[#A49375] shadow-xs transition-all focus:border-[#B8860B] focus:outline-none focus:ring-3 focus:ring-[#D4AF37]/25 disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contador-acompanhantes"
                        className="block text-sm font-semibold text-[#4A3B22]"
                      >
                        Acompanhantes
                      </label>
                      <span className="text-xs text-[#8C744A]">
                        (além de você, de 0 a {EVENT_INFO.maxCompanions})
                      </span>
                    </div>

                    <div
                      id="contador-acompanhantes"
                      className="mt-1.5 flex items-center justify-between rounded-xl border border-[#D4AF37]/45 bg-white p-2 shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={handleDecrease}
                        disabled={
                          isSubmitting || acompanhantes <= EVENT_INFO.minCompanions
                        }
                        aria-label="Diminuir acompanhantes"
                        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#FAF7F0] text-[#4A3B22] transition-all hover:border-[#B8860B] hover:bg-[#F4EBD3] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Minus className="h-5 w-5" />
                      </button>

                      <div className="text-center">
                        <span
                          className="block text-2xl font-bold tabular-nums text-[#4A3B22]"
                          aria-live="polite"
                        >
                          {acompanhantes}
                        </span>
                        <span className="text-[11px] font-medium text-[#8C744A]">
                          {acompanhantes === 1 ? 'acompanhante' : 'acompanhantes'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleIncrease}
                        disabled={
                          isSubmitting || acompanhantes >= EVENT_INFO.maxCompanions
                        }
                        aria-label="Aumentar acompanhantes"
                        className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#FAF7F0] text-[#4A3B22] transition-all hover:border-[#B8860B] hover:bg-[#F4EBD3] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <Plus className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Resumo Dinâmico em Tempo Real */}
                    <div
                      aria-live="polite"
                      className="mt-3 rounded-xl border border-[#D4AF37]/30 bg-[#FAF4E1]/70 px-4 py-2.5 text-center text-sm text-[#5A482A]"
                    >
                      Você + <strong className="font-semibold text-[#4A3B22]">{companionText}</strong> ={' '}
                      <strong className="font-bold text-[#9B7419]">{totalText}</strong>
                    </div>
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="gold-button inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-white transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Registrando confirmação...</span>
                      </>
                    ) : (
                      <span>Confirmar Presença</span>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </article>

        {/* Rodapé discreto com acesso ao Painel do Organizador */}
        <footer className="mt-6 flex flex-col items-center justify-center gap-2 text-center text-xs text-[#8C744A]">
          <p>
            Bodas de Ouro • {EVENT_INFO.couple} • 1976 – 2026
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-[#8C744A] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#4A3B22]"
          >
            <Lock className="h-3 w-3" />
            <span>Painel do Organizador</span>
          </Link>
        </footer>
      </main>
    </div>
  );
}
