import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Transacao } from './models/transacao.model';
import { TransacaoService } from './services/transacao.service';
import { ResumoComponent } from './components/resumo.component';
import { FormularioTransacaoComponent } from './components/formulario-transacao.component';
import { ListaTransacoesComponent } from './components/lista-transacoes.component';
import { GraficoPizzaComponent } from './components/grafico-pizza.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    ResumoComponent,
    FormularioTransacaoComponent,
    ListaTransacoesComponent,
    GraficoPizzaComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  transacoes: Transacao[] = [];
  transacaoEmEdicao: Transacao | null = null;
  categorias = CATEGORIAS;

  filtroCategoria = '';
  filtroTipo = '';
  mensagemErro = '';

  constructor(
    private transacaoService: TransacaoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregar();
  }

  get transacoesFiltradas(): Transacao[] {
    return this.transacoes.filter(
      (t) =>
        (!this.filtroTipo || t.tipo === this.filtroTipo) &&
        (!this.filtroCategoria || t.categoria === this.filtroCategoria)
    );
  }

  carregar(): void {
    this.transacaoService.listar().subscribe({
      next: (dados) => {
        this.transacoes = dados;
        this.mensagemErro = '';
        this.cdr.markForCheck();
      },
      error: () => {
        this.mensagemErro = 'Não foi possível carregar os dados. A API está rodando?';
        this.cdr.markForCheck();
      },
    });
  }

  salvar(transacao: Transacao): void {
    const requisicao = this.transacaoEmEdicao?._id
      ? this.transacaoService.atualizar(this.transacaoEmEdicao._id, transacao)
      : this.transacaoService.criar(transacao);

    requisicao.subscribe({
      next: () => {
        this.transacaoEmEdicao = null;
        this.carregar();
      },
      error: (e) => {
        this.mensagemErro = e.error?.erro ?? 'Erro ao salvar a movimentação.';
        this.cdr.markForCheck();
      },
    });
  }

  editar(transacao: Transacao): void {
    this.transacaoEmEdicao = transacao;
  }

  cancelarEdicao(): void {
    this.transacaoEmEdicao = null;
  }

  excluir(transacao: Transacao): void {
    if (!transacao._id || !confirm(`Excluir "${transacao.descricao}"?`)) return;

    this.transacaoService.remover(transacao._id).subscribe({
      next: () => {
        if (this.transacaoEmEdicao?._id === transacao._id) this.transacaoEmEdicao = null;
        this.carregar();
      },
      error: () => {
        this.mensagemErro = 'Erro ao excluir a movimentação.';
        this.cdr.markForCheck();
      },
    });
  }
}
