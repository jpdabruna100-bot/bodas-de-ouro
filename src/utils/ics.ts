import { EVENT_INFO } from '../constants/event';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function formatUtcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

/**
 * Gera e dispara o download do arquivo .ics para:
 * Sábado, 19 de Dezembro de 2026, das 18h às 21h (America/Fortaleza, UTC-3)
 * -> Em UTC: 20261219T210000Z até 20261220T000000Z
 */
export function downloadEventIcs(guestName?: string): void {
  const nowStamp = formatUtcStamp(new Date());
  const summary = `${EVENT_INFO.fullTitle} — ${EVENT_INFO.couple}`;
  const location = `${EVENT_INFO.venueName}, ${EVENT_INFO.venueAddress}`;
  const descriptionParts = [
    `${EVENT_INFO.header}.`,
    `"${EVENT_INFO.verseText}" ${EVENT_INFO.verseRef}`,
    guestName ? `Confirmação registrada em nome de: ${guestName}` : '',
    `Mapa: ${EVENT_INFO.googleMapsUrl}`,
  ].filter(Boolean);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bodas de Ouro//Salomao e Rosangela//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:bodas-de-ouro-salomao-rosangela-20261219@convite`,
    `DTSTAMP:${nowStamp}`,
    'DTSTART:20261219T210000Z',
    'DTEND:20261220T000000Z',
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descriptionParts.join('\n\n'))}`,
    `LOCATION:${escapeIcsText(location)}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`Lembrete: ${summary} começa em 2 horas!`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'bodas-de-ouro-salomao-rosangela.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
