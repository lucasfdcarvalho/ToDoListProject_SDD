# To-Do List

## Descricao

Este projeto consiste em uma aplicacao web de lista de tarefas desenvolvida com HTML5, CSS3 e JavaScript, seguindo a abordagem de Spec Driven Development com apoio do OpenSpec.

O objetivo da aplicacao e permitir o gerenciamento de tarefas de forma progressiva, com evolucao por versoes e validacao automatizada por meio de testes unitarios e funcionais.

## Funcionalidades implementadas

### Primeira versao

- cadastrar tarefas
- listar tarefas
- marcar tarefas como concluidas

### Segunda versao

- editar tarefas
- excluir tarefas
- definir prioridade
- filtrar tarefas por status
- validar campos obrigatorios
- persistir dados localmente com `localStorage`

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Vitest
- Cypress
- OpenSpec

## Estrutura principal do projeto

```txt
src/
  index.html
  main.js
  style.css
  task-filters.js
  task-options.js
  task-service.js
  task-storage.js
  task-store.js
  task-validator.js
  task-view.js

tests/
  unit/
  e2e/

docs/
  implement-todo-v1.md
  implement-todo-v2.md

openspec/
  specs/
  changes/
```

## Como instalar e executar o projeto

### Pre-requisitos

- Node.js instalado
- npm disponivel no terminal

### Instalar dependencias

```bash
npm install
```

### Executar o projeto localmente

```bash
npm run dev
```

Depois disso, acesse no navegador:

```txt
http://127.0.0.1:4173
```

## Como executar os testes

### Testes unitarios

```bash
npm run test:unit
```

### Testes funcionais / E2E

```bash
npm run test:e2e
```

### Executar toda a suite de testes

```bash
npm run test
```

## Resumo da arquitetura

O projeto foi estruturado de forma modular para separar responsabilidades entre interface, estado, regras de negocio, validacao, filtros e persistencia.

### Principais arquivos

- `src/main.js`
  - integra eventos da interface com os modulos do dominio

- `src/task-service.js`
  - concentra as regras de negocio das tarefas

- `src/task-store.js`
  - gerencia o estado em memoria

- `src/task-validator.js`
  - centraliza validacoes de titulo e prioridade

- `src/task-storage.js`
  - realiza leitura e escrita segura no `localStorage`

- `src/task-filters.js`
  - aplica filtros por status sem alterar a colecao original

- `src/task-view.js`
  - cuida da renderizacao e atualizacao do DOM

## Documentacao complementar

### Documentacao das implementacoes

- [docs/implement-todo-v1.md](/C:/Users/Lucas/Desktop/ToDoList/docs/implement-todo-v1.md:1)
- [docs/implement-todo-v2.md](/C:/Users/Lucas/Desktop/ToDoList/docs/implement-todo-v2.md:1)

### Especificacoes principais

- [openspec/specs/task-management/spec.md](/C:/Users/Lucas/Desktop/ToDoList/openspec/specs/task-management/spec.md:1)
- [openspec/specs/task-lifecycle/spec.md](/C:/Users/Lucas/Desktop/ToDoList/openspec/specs/task-lifecycle/spec.md:1)
- [openspec/specs/task-querying/spec.md](/C:/Users/Lucas/Desktop/ToDoList/openspec/specs/task-querying/spec.md:1)
- [openspec/specs/task-integrity/spec.md](/C:/Users/Lucas/Desktop/ToDoList/openspec/specs/task-integrity/spec.md:1)

### Historico das changes arquivadas

- `openspec/changes/archive/2026-05-31-implement-todo-v1/`
- `openspec/changes/archive/2026-05-31-implement-todo-v2/`

## Processo de desenvolvimento

O projeto foi desenvolvido em etapas, com proposta, design, especificacoes e tarefas organizadas por change no OpenSpec. Cada versao foi guiada por TDD, com testes unitarios para regras de negocio e testes funcionais para fluxos da interface.

## REFLEXAO

A evolução da especificação impactou bastante o desenvolvimento do projeto, porque na primeira etapa a aplicação era mais simples e tinha apenas as funções principais: cadastrar, listar e concluir tarefas. Isso ajudou a criar uma base inicial sem deixar o projeto muito complexo logo no começo.

Na segunda etapa, a especificação ficou mais detalhada, com novas regras, critérios de aceite e cenários de uso. Com isso, ficou mais fácil entender o que precisava ser feito antes de implementar, como editar tarefas, excluir, definir prioridade, filtrar por status, validar campos obrigatórios e salvar os dados localmente. Essa organização evitou que as funcionalidades fossem criadas de qualquer forma e ajudou a manter o projeto mais alinhado com os requisitos.

O uso da IA também foi importante, principalmente para ajudar a organizar as etapas, refinar a documentação, gerar partes do código, criar testes e revisar se a implementação estava de acordo com a especificação. Percebi que, quando a especificação era mais clara, as respostas da IA também ficavam melhores e mais próximas do que o projeto realmente precisava. Isso mostrou na prática como o Spec Driven Development ajuda a melhorar tanto o desenvolvimento quanto o uso da IA no processo.
