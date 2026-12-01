import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Transacao, corDaCategoria } from '../models/transacao.model';

@Component({
  selector: 'app-lista-transacoes',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  template: `
    @if (transacoes.length === 0) {
      <p class="vazio">Nenhuma movimentação encontrada.</p>
    } @else {
      <table>
        <thead>
          <tr>
            <th>Data</th><th>Descrição</th><th>Categoria</th><th>Valor</th><th></th>
          </tr>
        </thead>
        <tbody>
          @for (t of transacoes; track t._id) {
            <tr [style.border-left]="'6px solid ' + cor(t.categoria)">
              <td>{{ t.data | date: 'dd/MM/yyyy' : 'UTC' }}</td>
              <td>{{ t.descricao }}</td>
              <td>
                <span class="etiqueta" [style.background]="cor(t.categoria)">{{ t.categoria }}</span>
              </td>
              <td [class.receita]="t.tipo === 'receita'" [class.despesa]="t.tipo === 'despesa'">
                {{ t.tipo === 'despesa' ? '-' : '+' }} {{ t.valor | currency: 'BRL' }}
              </td>
              <td class="acoes">
                <button (click)="editar.emit(t)">Editar</button>
                <button class="perigo" (click)="excluir.emit(t)">Excluir</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    }
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; font-size: .8rem; color: #6b7280; padding: 8px; }
    td { padding: 10px 8px; border-top: 1px solid #e5e7eb; }
    .etiqueta { color: #fff; padding: 3px 10px; border-radius: 999px; font-size: .8rem; }
    .receita { color: #16a34a; font-weight: 600; }
    .despesa { color: #dc2626; font-weight: 600; }
    .acoes { display: flex; gap: 6px; justify-content: flex-end; }
    button { border: 0; border-radius: 6px; padding: 6px 10px; background: #e5e7eb; cursor: pointer; }
    button.perigo { background: #fee2e2; color: #b91c1c; }
    .vazio { color: #6b7280; text-align: center; padding: 24px; }
  `],
})
export class ListaTransacoesComponent {
  @Input() transacoes: Transacao[] = [];
  @Output() editar = new EventEmitter<Transacao>();
  @Output() excluir = new EventEmitter<Transacao>();

  cor(categoria: string): string {
    return corDaCategoria(categoria);
  }
}
