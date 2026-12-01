import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChartData } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Transacao, TipoTransacao, corDaCategoria } from '../models/transacao.model';

@Component({
  selector: 'app-grafico-pizza',
  standalone: true,
  imports: [FormsModule, BaseChartDirective],
  template: `
    <div class="cabecalho">
      <h2>{{ tipo === 'despesa' ? 'Despesas' : 'Receitas' }} por categoria</h2>
      <div class="controles">
        <select [ngModel]="tipo" (ngModelChange)="mudarTipo($event)">
          <option value="despesa">Despesas</option>
          <option value="receita">Receitas</option>
        </select>
        <button type="button" (click)="recarregar.emit()">Atualizar</button>
      </div>
    </div>

    @if (dados.labels?.length === 0) {
      <p class="vazio">Sem dados para exibir.</p>
    } @else {
      <div class="grafico">
        <canvas baseChart [data]="dados" type="pie"></canvas>
      </div>
    }
  `,
  styles: [`
    .cabecalho { display: flex; justify-content: space-between; align-items: center; }
    h2 { margin: 0; font-size: 1.1rem; }
    .controles { display: flex; gap: 8px; }
    select { padding: 6px; border-radius: 6px; border: 1px solid #d1d5db; }
    button { padding: 6px 12px; border: 0; border-radius: 6px; background: #2563eb; color: #fff; cursor: pointer; }
    .grafico { max-width: 320px; margin: 16px auto 0; }
    .vazio { color: #6b7280; }
  `],
})
export class GraficoPizzaComponent implements OnChanges {
  @Input() transacoes: Transacao[] = [];
  @Output() recarregar = new EventEmitter<void>();
  tipo: TipoTransacao = 'despesa';

  dados: ChartData<'pie'> = { labels: [], datasets: [{ data: [] }] };

  ngOnChanges(): void {
    this.atualizar();
  }

  mudarTipo(novoTipo: TipoTransacao): void {
    this.tipo = novoTipo;
    this.atualizar();
  }

  atualizar(): void {
    const totais: Record<string, number> = {};

    for (const t of this.transacoes) {
      if (t.tipo === this.tipo) {
        totais[t.categoria] = (totais[t.categoria] ?? 0) + t.valor;
      }
    }

    const categorias = Object.keys(totais);

    this.dados = {
      labels: categorias,
      datasets: [
        {
          data: categorias.map((c) => totais[c]),
          backgroundColor: categorias.map((c) => corDaCategoria(c)),
        },
      ],
    };
  }
}
