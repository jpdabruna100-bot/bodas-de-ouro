import type { Confirmacao } from '../types/rsvp';

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[;"\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function formatDateTimeBr(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * Exporta lista de confirmações em CSV com BOM UTF-8 (\uFEFF)
 * para abertura direta no Excel preservando acentuação em português.
 */
export function exportConfirmacoesToCsv(confirmacoes: Confirmacao[]): void {
  const headers = [
    'Nome Principal',
    'Acompanhantes',
    'Total de Pessoas',
    'Data e Hora da Confirmação',
  ];

  const rows = confirmacoes.map((item) => [
    escapeCsvCell(item.nome_principal),
    escapeCsvCell(item.acompanhantes),
    escapeCsvCell(item.total_pessoas),
    escapeCsvCell(formatDateTimeBr(item.created_at)),
  ]);

  const totalPessoas = confirmacoes.reduce((acc, c) => acc + c.total_pessoas, 0);
  const totalAcompanhantes = confirmacoes.reduce(
    (acc, c) => acc + c.acompanhantes,
    0,
  );

  rows.push([]);
  rows.push([
    escapeCsvCell(`TOTAL (${confirmacoes.length} cadastros)`),
    escapeCsvCell(totalAcompanhantes),
    escapeCsvCell(totalPessoas),
    '',
  ]);

  const csvContent =
    '\uFEFF' + [headers.map(escapeCsvCell).join(';'), ...rows.map((r) => r.join(';'))].join('\r\n');

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `confirmacoes-bodas-de-ouro-${today}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
