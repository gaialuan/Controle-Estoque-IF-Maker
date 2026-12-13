export type TipoMovimentacao = 'entrada' | 'saida';

export interface Movimentacao {
  id: number;
  itemId: number;
  itemNome: string;
  tipo: TipoMovimentacao;
  quantidade: number;
  data: string; // formato ISO (yyyy-MM-dd) vindo do input type="date"
  responsavel: string;
}
