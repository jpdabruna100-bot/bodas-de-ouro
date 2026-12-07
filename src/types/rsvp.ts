export interface Confirmacao {
  id: string;
  nome_principal: string;
  acompanhantes: number;
  total_pessoas: number;
  created_at: string;
}

export interface ConfirmacaoSubmission {
  nome_principal: string;
  acompanhantes: number;
  total_pessoas: number;
}
