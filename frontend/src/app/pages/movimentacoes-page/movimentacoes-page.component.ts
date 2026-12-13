
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  Movimentacao,
  TipoMovimentacao
} from '../../models/movimentacao.model';
import { Item } from '../../models/item.model';
import { MovimentacaoService } from '../../services/movimentacao.service';
import { ItemService } from '../../services/item.service';

@Component({
  selector: 'app-movimentacoes-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movimentacoes-page.component.html'
})
export class MovimentacoesPageComponent implements OnInit {
  movimentacoes: Movimentacao[] = [];
  itens: Item[] = [];

  itemIdFiltro: number | null = null;
  tipoFiltro: TipoMovimentacao | '' = '';

  movimentacaoEditando: number | null = null;

  formulario = {
    itemId: null as number | null,
    tipo: 'entrada' as TipoMovimentacao,
    quantidade: 1,
    data: '',
    responsavel: ''
  };

  constructor(
    private movimentacaoService: MovimentacaoService,
    private itemService: ItemService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarItens();
    this.carregarMovimentacoes();

    this.route.queryParamMap.subscribe(params => {
      const itemId = params.get('itemId');
      this.itemIdFiltro = itemId ? Number(itemId) : null;
    });
  }

  private carregarItens(): void {
    this.itemService.listar().subscribe({
      next: dados => this.itens = dados,
      error: erro => {
        console.error('Erro ao carregar itens:', erro);
        alert('Não foi possível carregar os itens.');
      }
    });
  }

  private carregarMovimentacoes(): void {
    this.movimentacaoService.listarTodas().subscribe({
      next: dados => this.movimentacoes = dados,
      error: erro => {
        console.error('Erro ao carregar movimentações:', erro);
        alert('Não foi possível carregar o histórico.');
      }
    });
  }

  get itemFiltrado(): Item | undefined {
    return this.itemIdFiltro !== null
      ? this.itens.find(item => item.id === this.itemIdFiltro!)
      : undefined;
  }

  get movimentacoesFiltradas(): Movimentacao[] {
    return this.movimentacoes
      .filter(mov =>
        this.itemIdFiltro === null || mov.itemId === this.itemIdFiltro
      )
      .filter(mov =>
        !this.tipoFiltro || mov.tipo === this.tipoFiltro
      )
      .sort((a, b) =>
        b.data.localeCompare(a.data) || b.id - a.id
      );
  }

  get totalEntradas(): number {
    return this.movimentacoesFiltradas
      .filter(mov => mov.tipo === 'entrada')
      .reduce((total, mov) => total + mov.quantidade, 0);
  }

  get totalSaidas(): number {
    return this.movimentacoesFiltradas
      .filter(mov => mov.tipo === 'saida')
      .reduce((total, mov) => total + mov.quantidade, 0);
  }

  get saldoMovimentacoes(): number {
    return this.totalEntradas - this.totalSaidas;
  }

  iniciarEdicao(mov: Movimentacao): void {
    this.movimentacaoEditando = mov.id;

    this.formulario = {
      itemId: mov.itemId,
      tipo: mov.tipo,
      quantidade: mov.quantidade,
      data: mov.data,
      responsavel: mov.responsavel
    };
  }

  cancelarEdicao(): void {
    this.movimentacaoEditando = null;
    this.limparFormulario();
  }

  salvarEdicao(): void {
    if (
      this.movimentacaoEditando === null ||
      this.formulario.itemId === null ||
      this.formulario.quantidade <= 0 ||
      !this.formulario.data ||
      !this.formulario.responsavel.trim()
    ) {
      alert('Preencha todos os campos corretamente.');
      return;
    }

    this.movimentacaoService.editar(
      this.movimentacaoEditando,
      this.formulario.itemId,
      this.formulario.tipo,
      this.formulario.quantidade,
      this.formulario.data,
      this.formulario.responsavel.trim()
    ).subscribe({
      next: () => {
        alert('Movimentação atualizada com sucesso!');
        this.cancelarEdicao();
        this.carregarMovimentacoes();
        this.carregarItens();
      },
      error: erro => {
        console.error('Erro ao editar movimentação:', erro);
        alert(
          erro.error?.message ||
          'Não foi possível editar a movimentação. Verifique o estoque disponível.'
        );
      }
    });
  }

  excluirMovimentacao(mov: Movimentacao): void {
    const confirmado = confirm(
      `Deseja realmente excluir esta movimentação de ${mov.itemNome}? O estoque será atualizado.`
    );

    if (!confirmado) return;

    this.movimentacaoService.excluir(mov.id).subscribe({
      next: () => {
        alert('Movimentação excluída com sucesso!');

        if (this.movimentacaoEditando === mov.id) {
          this.cancelarEdicao();
        }

        this.carregarMovimentacoes();
        this.carregarItens();
      },
      error: erro => {
        console.error('Erro ao excluir movimentação:', erro);
        alert(
          erro.error?.message ||
          'Não foi possível excluir a movimentação.'
        );
      }
    });
  }

  private limparFormulario(): void {
    this.formulario = {
      itemId: null,
      tipo: 'entrada',
      quantidade: 1,
      data: '',
      responsavel: ''
    };
  }

  limparFiltroItem(): void {
    this.router.navigate(['/movimentacoes'], {
      queryParams: {}
    });
  }
}
