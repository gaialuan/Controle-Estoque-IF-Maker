
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Item } from '../../models/item.model';
import { TipoMovimentacao } from '../../models/movimentacao.model';
import { ItemService } from '../../services/item.service';
import { MovimentacaoService } from '../../services/movimentacao.service';

@Component({
  selector: 'app-itens-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itens-page.component.html'
})
export class ItensPageComponent {
  itens: Item[] = [];
  categorias: string[] = [];
  categoriaFiltro = '';

  mostrarFormularioItem = false;
  itemEmEdicao: Item | null = null;
  nome = '';
  categoria = '';
  quantidadeDisponivel = 0;
  quantidadeMinima = 0;
  localizacao = '';

  itemParaMovimentar: Item | null = null;
  tipoMovimentacao: TipoMovimentacao = 'entrada';
  quantidadeMovimentacao = 1;
  dataMovimentacao = new Date().toISOString().substring(0, 10);
  responsavelMovimentacao = '';

  constructor(
    private itemService: ItemService,
    private movimentacaoService: MovimentacaoService,
    private router: Router
  ) {
    this.carregarItens();
  }

  private carregarItens(): void {
    this.itemService.listar().subscribe({
      next: dados => {
        this.itens = dados;
        this.categorias = Array.from(
          new Set(dados.map(item => item.categoria))
        ).sort();
      },
      error: erro => {
        console.error('Erro ao carregar itens:', erro);
        alert('Não foi possível carregar os itens.');
      }
    });
  }

  get itensFiltrados(): Item[] {
    if (!this.categoriaFiltro) return this.itens;
    return this.itens.filter(item => item.categoria === this.categoriaFiltro);
  }

  get totalItens(): number {
    return this.itens.length;
  }

  get totalUnidades(): number {
    return this.itens.reduce(
      (total, item) => total + item.quantidadeDisponivel,
      0
    );
  }

  get totalAbaixoDoMinimo(): number {
    return this.itens.filter(item => this.abaixoDoMinimo(item)).length;
  }

  abaixoDoMinimo(item: Item): boolean {
    return item.quantidadeDisponivel < item.quantidadeMinima;
  }

  iniciaisItem(nome: string): string {
    return nome
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(palavra => palavra.charAt(0).toUpperCase())
      .join('');
  }

  abrirNovoItem(): void {
    this.itemEmEdicao = null;
    this.limparFormularioItem();
    this.mostrarFormularioItem = true;
  }

  editarItem(item: Item): void {
    this.itemEmEdicao = item;
    this.nome = item.nome;
    this.categoria = item.categoria;
    this.quantidadeDisponivel = item.quantidadeDisponivel;
    this.quantidadeMinima = item.quantidadeMinima;
    this.localizacao = item.localizacao;
    this.mostrarFormularioItem = true;
  }

  salvarItem(): void {
    if (!this.nome.trim() || !this.categoria.trim() || !this.localizacao.trim()) {
      alert('Preencha nome, categoria e localização.');
      return;
    }

    if (this.quantidadeDisponivel < 0 || this.quantidadeMinima < 0) {
      alert('As quantidades não podem ser negativas.');
      return;
    }

    const dados = {
      nome: this.nome.trim(),
      categoria: this.categoria.trim(),
      quantidadeDisponivel: this.quantidadeDisponivel,
      quantidadeMinima: this.quantidadeMinima,
      localizacao: this.localizacao.trim()
    };

    const operacao = this.itemEmEdicao
      ? this.itemService.editar(this.itemEmEdicao.id, dados)
      : this.itemService.cadastrar(dados);

    operacao.subscribe({
      next: () => {
        this.cancelarFormularioItem();
        this.carregarItens();
      },
      error: erro => {
        console.error('Erro ao salvar item:', erro);
        alert('Não foi possível salvar o item.');
      }
    });
  }

  cancelarFormularioItem(): void {
    this.mostrarFormularioItem = false;
    this.itemEmEdicao = null;
    this.limparFormularioItem();
  }

  private limparFormularioItem(): void {
    this.nome = '';
    this.categoria = '';
    this.quantidadeDisponivel = 0;
    this.quantidadeMinima = 0;
    this.localizacao = '';
  }

  excluirItem(item: Item): void {
    if (confirm(`Tem certeza que deseja excluir "${item.nome}" do estoque?`)) {
      this.itemService.excluir(item.id).subscribe({
        next: () => this.carregarItens(),
        error: erro => {
          console.error('Erro ao excluir item:', erro);
          alert('Não foi possível excluir o item.');
        }
      });
    }
  }

  abrirMovimentacao(item: Item): void {
    this.itemParaMovimentar = item;
    this.tipoMovimentacao = 'entrada';
    this.quantidadeMovimentacao = 1;
    this.dataMovimentacao = new Date().toISOString().substring(0, 10);
    this.responsavelMovimentacao = '';
  }

  registrarMovimentacao(): void {
    if (!this.itemParaMovimentar) return;

    if (this.quantidadeMovimentacao <= 0) {
      alert('A quantidade deve ser maior que zero.');
      return;
    }

    if (!this.responsavelMovimentacao.trim()) {
      alert('Informe o responsável pela movimentação.');
      return;
    }

    this.movimentacaoService.registrar(
      this.itemParaMovimentar.id,
      this.tipoMovimentacao,
      this.quantidadeMovimentacao,
      this.dataMovimentacao,
      this.responsavelMovimentacao.trim()
    ).subscribe({
      next: () => {
        this.itemParaMovimentar = null;
        this.carregarItens();
        alert('Movimentação registrada com sucesso!');
      },
      error: erro => {
        console.error('Erro ao registrar movimentação:', erro);
        const mensagem = erro.error?.message || 'Não foi possível registrar a movimentação.';
        alert(mensagem);
      }
    });
  }

  cancelarMovimentacao(): void {
    this.itemParaMovimentar = null;
  }

  verHistorico(item: Item): void {
    this.router.navigate(
      ['/movimentacoes'],
      { queryParams: { itemId: item.id } }
    );
  }
}
