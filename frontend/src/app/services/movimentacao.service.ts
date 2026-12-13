
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import {
  Movimentacao,
  TipoMovimentacao
} from '../models/movimentacao.model';

@Injectable({
  providedIn: 'root'
})
export class MovimentacaoService {
  private apiUrl = 'http://localhost:8080/movimentacoes';

  constructor(private http: HttpClient) {}

  listarTodas(): Observable<Movimentacao[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(dados => dados.map(mov => this.converterMovimentacao(mov)))
    );
  }

  listarPorItem(itemId: number): Observable<Movimentacao[]> {
    return this.listarTodas().pipe(
      map(movimentacoes =>
        movimentacoes
          .filter(mov => mov.itemId === itemId)
          .sort((a, b) => b.data.localeCompare(a.data))
      )
    );
  }

  registrar(
    itemId: number,
    tipo: TipoMovimentacao,
    quantidade: number,
    data: string,
    responsavel: string
  ): Observable<Movimentacao> {
    const dados = {
      item: { id: itemId },
      tipo: tipo === 'entrada' ? 'ENTRADA' : 'SAIDA',
      quantidade,
      data: `${data}T00:00:00`,
      responsavel
    };

    return this.http.post<any>(this.apiUrl, dados).pipe(
      map(mov => this.converterMovimentacao(mov))
    );
  }

  editar(
    id: number,
    itemId: number,
    tipo: TipoMovimentacao,
    quantidade: number,
    data: string,
    responsavel: string
  ): Observable<Movimentacao> {
    const dados = {
      item: { id: itemId },
      tipo: tipo === 'entrada' ? 'ENTRADA' : 'SAIDA',
      quantidade,
      data: `${data}T00:00:00`,
      responsavel
    };

    return this.http.put<any>(`${this.apiUrl}/${id}`, dados).pipe(
      map(mov => this.converterMovimentacao(mov))
    );
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private converterMovimentacao(mov: any): Movimentacao {
    return {
      id: mov.id,
      itemId: mov.item?.id,
      itemNome: mov.item?.nome ?? '',
      tipo: mov.tipo.toLowerCase() as TipoMovimentacao,
      quantidade: mov.quantidade,
      data: mov.data.substring(0, 10),
      responsavel: mov.responsavel
    };
  }
}
