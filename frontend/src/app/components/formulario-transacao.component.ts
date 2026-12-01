import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CATEGORIAS, Transacao } from '../models/transacao.model';

@Component({
  selector: 'app-formulario-transacao',
  standalone: true,
  imports: [FormsModule],
  template: `
    <form #form="ngForm" (ngSubmit)="enviar(form)" class="formulario">
      <h2>{{ editando ? 'Editar movimentação' : 'Nova movimentação' }}</h2>

      <label>Tipo
        <select name="tipo" [(ngModel)]="modelo.tipo" required>
          <option value="receita">Receita (entrada)</option>
          <option value="despesa">Despesa (saída)</option>
        </select>
      </label>

      <label>Descrição
        <input name="descricao" [(ngModel)]="modelo.descricao" required placeholder="Ex.: Mercado" />
      </label>

      <label>Categoria
        <select name="categoria" [(ngModel)]="modelo.categoria" required>
          <option value="" disabled>Selecione...</option>
          @for (c of categorias; track c.nome) {
            <option [value]="c.nome">{{ c.nome }}</option>
          }
        </select>
      </label>

      <label>Valor (R$)
        <input name="valor" type="number" step="0.01" min="0.01" [(ngModel)]="modelo.valor" required />
      </label>

      <label>Data
        <input name="data" type="date" [(ngModel)]="modelo.data" required />
      </label>

      <div class="acoes">
        <button type="submit" [disabled]="form.invalid">{{ editando ? 'Salvar alterações' : 'Adicionar' }}</button>
        @if (editando) {
          <button type="button" class="secundario" (click)="cancelar.emit()">Cancelar</button>
        }
      </div>
    </form>
  `,
  styles: [`
    .formulario { display: flex; flex-direction: column; gap: 10px; }
    h2 { margin: 0 0 4px; font-size: 1.1rem; }
    label { display: flex; flex-direction: column; gap: 4px; font-size: .85rem; color: #374151; }
    input, select { padding: 8px; border: 1px solid #d1d5db; border-radius: 6px; font-size: .95rem; }
    .acoes { display: flex; gap: 8px; }
    button { padding: 10px 14px; border: 0; border-radius: 6px; background: #2563eb; color: #fff; cursor: pointer; }
    button:disabled { background: #9ca3af; cursor: not-allowed; }
    button.secundario { background: #6b7280; }
  `],
})
export class FormularioTransacaoComponent {
  @Output() salvar = new EventEmitter<Transacao>();
  @Output() cancelar = new EventEmitter<void>();

  categorias = CATEGORIAS;
  modelo: Transacao = this.novaTransacao();
  editando = false;

  @Input() set transacao(valor: Transacao | null) {
    this.editando = !!valor;
    this.modelo = valor
      ? { ...valor, data: valor.data.slice(0, 10) }
      : this.novaTransacao();
  }

  enviar(form: NgForm): void {
    if (form.invalid) return;
    this.salvar.emit({ ...this.modelo, valor: Number(this.modelo.valor) });
    if (!this.editando) {
      this.modelo = this.novaTransacao();
      form.resetForm(this.modelo);
    }
  }

  private novaTransacao(): Transacao {
    return {
      tipo: 'despesa',
      descricao: '',
      categoria: '',
      valor: null as unknown as number,
      data: this.dataDeHoje(),
    };
  }

  private dataDeHoje(): string {
    const hoje = new Date();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    return `${hoje.getFullYear()}-${mes}-${dia}`;
  }
}
