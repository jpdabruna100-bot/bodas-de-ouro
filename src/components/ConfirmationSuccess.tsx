import { CalendarPlus, CheckCircle2, MapPin, RotateCcw, Users } from 'lucide-react';
import { EVENT_INFO } from '../constants/event';
import type { ConfirmacaoSubmission } from '../types/rsvp';
import { downloadEventIcs } from '../utils/ics';

interface ConfirmationSuccessProps {
  submission: ConfirmacaoSubmission;
  onNewConfirmation: () => void;
}

export function ConfirmationSuccess({
  submission,
  onNewConfirmation,
}: ConfirmationSuccessProps) {
  const { nome_principal, acompanhantes, total_pessoas } = submission;
  const companionLabel =
    acompanhantes === 1 ? '1 acompanhante' : `${acompanhantes} acompanhantes`;
  const totalLabel =
    total_pessoas === 1
      ? '1 pessoa confirmada'
      : `${total_pessoas} pessoas confirmadas`;

  return (
    <div className="animate-fade-in-up text-center">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#FAF4E1] text-[#B8860B] shadow-sm">
        <CheckCircle2 className="h-9 w-9" strokeWidth={1.8} />
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8860B]">
        Confirmação Registrada
      </p>

      <h2
        className="mt-2 text-3xl font-semibold text-[#4A3B22] sm:text-4xl"
        style={{ fontFamily: 'var(--font-serif-display)' }}
      >
        Presença Confirmada!
      </h2>

      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6E5C3E] sm:text-base">
        Obrigado, <strong className="font-semibold text-[#4A3B22]">{nome_principal}</strong>!
        Será uma grande alegria celebrar os 50 anos de união de{' '}
        <span className="font-medium text-[#4A3B22]">{EVENT_INFO.couple}</span> com você.
      </p>

      {/* Resumo da Confirmação */}
      <div className="mt-6 rounded-2xl border border-[#D4AF37]/35 bg-[#FAF7F0]/90 p-5 text-left">
        <div className="flex items-start gap-3 border-b border-[#D4AF37]/20 pb-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#9B7419]">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#8C744A]">
              Resumo da Confirmação
            </p>
            <p className="mt-0.5 text-base font-semibold text-[#4A3B22]">
              {nome_principal}
            </p>
            <p className="mt-0.5 text-sm text-[#6E5C3E]">
              Você + {companionLabel} ={' '}
              <strong className="font-semibold text-[#9B7419]">{totalLabel}</strong>
            </p>
          </div>
        </div>

        <div className="mt-3.5 space-y-2 text-sm text-[#5F4E33]">
          <p>
            <span className="font-semibold text-[#4A3B22]">Data e Horário: </span>
            {EVENT_INFO.dateTimeDisplay}
          </p>
          <p>
            <span className="font-semibold text-[#4A3B22]">Local: </span>
            {EVENT_INFO.fullLocation}
          </p>
        </div>
      </div>

      {/* Ações pós-confirmação */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => downloadEventIcs(nome_principal)}
          className="gold-button inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all active:scale-[0.99]"
        >
          <CalendarPlus className="h-4 w-4 shrink-0" />
          <span>Salvar na Agenda</span>
        </button>

        <a
          href={EVENT_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-white px-5 py-3 text-sm font-semibold text-[#4A3B22] transition-all hover:border-[#B8860B] hover:bg-[#FAF7F0] active:scale-[0.99]"
        >
          <MapPin className="h-4 w-4 shrink-0 text-[#B8860B]" />
          <span>Como Chegar</span>
        </a>
      </div>

      <button
        type="button"
        onClick={onNewConfirmation}
        className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#8C744A] underline-offset-4 transition-colors hover:text-[#4A3B22] hover:underline"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span>Fazer outra confirmação</span>
      </button>
    </div>
  );
}
