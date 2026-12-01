import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Transacao } from '../models/transacao.model';

@Component({
  selector: 'app-resumo',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <section class="resumo">
      <div class="card receita">
        <span>Receitas</span>
        <strong>{{ totalReceitas | currency: 'BRL' }}</strong>
      </div>
      <div class="card despesa">
        <span>Despesas</span>
        <strong>{{ totalDespesas | currency: 'BRL' }}</strong>
      </div>
      <div class="card saldo" [class.negativo]="saldo < 0">
        <span>Saldo</span>
        <strong>{{ saldo | currency: 'BRL' }}</strong>
      </div>
    </section>
  `,
  styles: [`
    .resumo { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .card { padding: 16px; border-radius: 10px; color: #fff; display: flex; flex-direction: column; gap: 4px; }
    .card strong { font-size: 1.4rem; }
    .receita { background: #16a34a; }
    .despesa { background: #dc2626; }
    .saldo { background: #2563eb; }
    .saldo.negativo { background: #7f1d1d; }
  `],
})
export class ResumoComponent {
  @Input() transacoes: Transacao[] = [];

  get totalReceitas(): number {
    return this.somar('receita');
  }

  get totalDespesas(): number {
    return this.somar('despesa');
  }

  get saldo(): number {
    return this.totalReceitas - this.totalDespesas;
  }

  private somar(tipo: 'receita' | 'despesa'): number {
    return this.transacoes
      .filter((t) => t.tipo === tipo)
      .reduce((total, t) => total + t.valor, 0);
  }
}
