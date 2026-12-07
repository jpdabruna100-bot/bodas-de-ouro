import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Confirmacao } from '../types/rsvp';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

function requireClient(): SupabaseClient {
  if (!supabase) {
    throw new Error(
      'Supabase não configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env.',
    );
  }
  return supabase;
}

export async function salvarConfirmacao(
  nomePrincipal: string,
  acompanhantes: number,
): Promise<void> {
  const client = requireClient();
  const nomeLimpo = nomePrincipal.trim();

  if (!nomeLimpo) {
    throw new Error('Por favor, informe o seu nome completo.');
  }

  if (!Number.isInteger(acompanhantes) || acompanhantes < 0 || acompanhantes > 30) {
    throw new Error('A quantidade de acompanhantes deve estar entre 0 e 30.');
  }

  const { error } = await client.from('confirmacoes').insert({
    nome_principal: nomeLimpo,
    acompanhantes,
  });

  if (error) {
    throw new Error(
      'Não foi possível registrar sua confirmação agora. Tente novamente em instantes.',
    );
  }
}

export async function listarConfirmacoes(
  senhaAdmin: string,
): Promise<Confirmacao[]> {
  const client = requireClient();

  const { data, error } = await client.rpc('listar_confirmacoes', {
    senha_admin: senhaAdmin,
  });

  if (error) {
    if (error.code === '28000' || error.message.toLowerCase().includes('senha')) {
      throw new Error('Senha incorreta. Verifique e tente novamente.');
    }
    throw new Error(`Erro ao carregar confirmações: ${error.message}`);
  }

  return (data ?? []) as Confirmacao[];
}

export async function excluirConfirmacao(
  registroId: string,
  senhaAdmin: string,
): Promise<boolean> {
  const client = requireClient();

  const { data, error } = await client.rpc('excluir_confirmacao', {
    registro_id: registroId,
    senha_admin: senhaAdmin,
  });

  if (error) {
    if (error.code === '28000' || error.message.toLowerCase().includes('senha')) {
      throw new Error('Sessão expirada ou senha incorreta.');
    }
    throw new Error(`Erro ao excluir registro: ${error.message}`);
  }

  return Boolean(data);
}
