# Gestor Financeiro Pessoal — projeto acadêmico FACENS

> Avaliação final de Desenvolvimento Web e Front-End. Projeto acadêmico, não produto comercial. A versão atual não possui autenticação de usuários.

Aplicação para controle financeiro pessoal: cadastro de receitas e despesas por categoria, data e valor, com saldo, filtros, cores por categoria e gráfico de pizza (bônus).

**Stack:** Angular (Angular CLI) → API REST em Node.js + Express → MongoDB (Mongoose)

## Como rodar

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env     # ajuste a MONGODB_URI se usar Atlas
npm run dev              # ou: npm start
```
A API sobe em `http://localhost:3000` (porta definida no `.env`).

### 2. Frontend
```bash
cd frontend
npm install
ng serve
```
Abra `http://localhost:4200`.

## Endpoints da API

| Verbo  | Rota                  | Ação                                    | Resposta                  |
|--------|-----------------------|-----------------------------------------|---------------------------|
| GET    | /api/transacoes       | Lista (aceita `?tipo=` e `?categoria=`) | 200 + array JSON          |
| GET    | /api/transacoes/:id   | Busca uma                               | 200 ou 404                |
| POST   | /api/transacoes       | Cria                                    | 201 + objeto criado       |
| PUT    | /api/transacoes/:id   | Atualiza                                | 200 + objeto atualizado   |
| DELETE | /api/transacoes/:id   | Remove                                  | 200 + mensagem            |

Erros de validação retornam 400 com `{ "erro": "mensagem" }`.

## Estrutura
```
backend/
  server.js                 # Express, CORS, conexão Mongoose, porta via .env
  .env.example              # PORT e MONGODB_URI (copie para .env)
  src/models/Transacao.js   # Schema Mongoose
  src/routes/transacoes.js  # CRUD
frontend/                   # projeto criado com Angular CLI
  src/main.ts
  src/app/
    app.component.*         # tela principal, filtros e orquestração
    app.config.ts           # HttpClient e locale pt-BR
    models/                 # interface Transacao + categorias e cores
    services/               # TransacaoService (consumo da API)
    components/             # resumo, formulário, lista, gráfico de pizza
```
