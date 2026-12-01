export type TipoTransacao = 'receita' | 'despesa';

export interface Transacao {
  _id?: string;
  tipo: TipoTransacao;
  descricao: string;
  categoria: string;
  valor: number;
  data: string;
}

export interface Categoria {
  nome: string;
  cor: string;
}

export const CATEGORIAS: Categoria[] = [
  { nome: 'Alimentação', cor: '#f97316' },
  { nome: 'Moradia', cor: '#3b82f6' },
  { nome: 'Transporte', cor: '#eab308' },
  { nome: 'Lazer', cor: '#ec4899' },
  { nome: 'Saúde', cor: '#ef4444' },
  { nome: 'Educação', cor: '#8b5cf6' },
  { nome: 'Salário', cor: '#22c55e' },
  { nome: 'Investimentos', cor: '#14b8a6' },
  { nome: 'Outros', cor: '#6b7280' },
];

export function corDaCategoria(nome: string): string {
  return CATEGORIAS.find((c) => c.nome === nome)?.cor ?? '#9ca3af';
}
