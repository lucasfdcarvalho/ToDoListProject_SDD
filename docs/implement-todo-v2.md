# Implementacao da v2 da To-Do List

## Objetivo

Expandir a aplicacao da v1 com funcionalidades de gerenciamento mais completas, mantendo a arquitetura modular em JavaScript e a metodologia TDD como base da implementacao.

Esta versao adiciona:

- edicao de tarefas
- exclusao de tarefas
- definicao de prioridade
- filtros por status
- validacao compartilhada de campos obrigatorios
- persistencia local com `localStorage`

## Estrutura e arquitetura implementadas

### Interface

- `src/index.html`
  - seletor de prioridade no cadastro
  - botoes de filtro por status
  - controles por item para editar, concluir, excluir e alterar prioridade

- `src/style.css`
  - estilos para badges de prioridade
  - estados visuais de filtros ativos
  - formulario de edicao inline
  - refinamentos para os novos controles da v2

### Camada de dominio e estado

- `src/task-store.js`
  - agora suporta busca por id e remocao

- `src/task-service.js`
  - criacao com prioridade padrao
  - atualizacao de titulo
  - atualizacao de prioridade
  - exclusao de tarefas
  - filtragem por status
  - persistencia automatica das mutacoes
  - atualizacao segura de `updatedAt`

### Novos modulos

- `src/task-options.js`
  - constantes de filtros e prioridades
  - labels para renderizacao

- `src/task-validator.js`
  - validacao compartilhada de titulo obrigatorio
  - validacao de prioridade permitida

- `src/task-storage.js`
  - leitura e escrita segura no `localStorage`
  - fallback para lista vazia em payloads invalidos

- `src/task-filters.js`
  - filtro derivado por `all`, `pending` e `completed`

- `src/task-view.js`
  - renderizacao dos novos controles da v2
  - edicao inline
  - estados derivados do filtro selecionado
  - contador ajustado para listas filtradas

- `src/main.js`
  - integracao entre UI, validacao, persistencia, filtros e service
  - inicializacao com restauracao de tarefas persistidas
  - manipulacao de eventos de editar, excluir, concluir, filtrar e alterar prioridade

## Comportamentos entregues

### Edicao de tarefas

- permite editar o titulo de uma tarefa existente
- preserva o identificador da tarefa
- impede salvar titulo vazio
- atualiza a interface imediatamente apos salvar
- persiste a alteracao localmente

### Exclusao de tarefas

- permite excluir tarefas com confirmacao
- remove o item da lista imediatamente
- atualiza o armazenamento local
- mantem consistencia da lista filtrada apos remocao

### Prioridade

- toda tarefa possui prioridade
- prioridade padrao no cadastro: `medium`
- valores suportados: `low`, `medium`, `high`
- prioridade pode ser alterada apos criacao
- interface diferencia visualmente as prioridades

### Filtros por status

- filtros disponiveis:
  - `all`
  - `pending`
  - `completed`
- a filtragem afeta apenas a visualizacao
- a colecao original permanece intacta
- a lista visivel e recalculada apos mutacoes

### Validacao

- titulo obrigatorio no cadastro
- titulo obrigatorio na edicao
- prioridade invalida e rejeitada
- mensagens de erro sao exibidas na interface

### Persistencia local

- tarefas sao salvas no `localStorage`
- tarefas sao restauradas ao iniciar a aplicacao
- payloads invalidos nao quebram a aplicacao
- a aplicacao faz fallback seguro para lista vazia quando necessario

## Modelo de dados da v2

Cada tarefa passou a incluir:

- `id`
- `title`
- `completed`
- `priority`
- `createdAt`
- `updatedAt`

## Testes implementados

### Testes unitarios

Arquivos:

- `tests/unit/task-service.test.js`
- `tests/unit/task-storage.test.js`
- `tests/unit/task-validator.test.js`

Cobertura:

- criacao com prioridade padrao
- rejeicao de titulo vazio
- rejeicao de prioridade invalida
- edicao preservando id
- exclusao segura
- alteracao de prioridade
- filtros por status
- persistencia local
- tratamento de payloads invalidos
- validacao compartilhada

Resultado validado:

- `Vitest`: 14 testes passando

### Testes funcionais / E2E

Arquivo:

- `tests/e2e/todo.cy.js`

Cobertura:

- cadastro e listagem com prioridade padrao
- restauracao de tarefas apos reload
- validacao de erro em cadastro e edicao
- edicao de tarefa existente
- alteracao de prioridade na interface
- exclusao com confirmacao
- consistencia de filtros apos mutacoes

Resultado validado:

- `Cypress`: 5 testes passando

## Scripts utilizados

Em `package.json`:

- `npm run dev`
- `npm run test:unit`
- `npm run test:e2e`
- `npm run test`

## Observacoes

- A persistencia da v2 utiliza `localStorage`; nao ha sincronizacao remota.
- A change OpenSpec correspondente foi `implement-todo-v2`.
- Os specs principais da v2 foram sincronizados em:
  - `openspec/specs/task-lifecycle/spec.md`
  - `openspec/specs/task-querying/spec.md`
  - `openspec/specs/task-integrity/spec.md`
