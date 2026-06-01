## Why

A v1 validou o fluxo essencial de cadastro, listagem e conclusao de tarefas, mas ainda depende de estado em memoria e nao cobre operacoes esperadas em um gerenciador de tarefas mais util no uso diario. A v2 expande a aplicacao com edicao, exclusao, prioridade, filtros, validacao mais explicita e persistencia local, mantendo a evolucao guiada por TDD.

## What Changes

- Adicionar operacoes de edicao e exclusao de tarefas na interface e no dominio.
- Introduzir prioridade de tarefa com valor padrao e diferenciacao visual.
- Permitir filtragem por status para visualizar todas, pendentes ou concluidas.
- Fortalecer a validacao de campos obrigatorios no cadastro e na edicao.
- Persistir tarefas localmente com `localStorage` e restaurar o estado ao iniciar a aplicacao.
- Definir especificacoes detalhadas com funcionalidades, regras de negocio, criterios de aceite e cenarios de uso para a v2.
- Manter a implementacao baseada em TDD com testes unitarios e funcionais para cada alteracao.

## Capabilities

### New Capabilities
- `task-lifecycle`: cobre edicao, exclusao e definicao de prioridade das tarefas ao longo do ciclo de vida.
- `task-querying`: cobre a filtragem de tarefas por status na interface sem alterar a colecao original.
- `task-integrity`: cobre validacao de campos obrigatorios e persistencia local segura com restauracao de dados.

### Modified Capabilities

## Impact

- Evolucao dos modulos em `src/` para suportar novos estados, validacoes e armazenamento local.
- Criacao ou ajuste de testes unitarios com `Vitest` para regras de negocio da v2.
- Criacao ou ajuste de testes funcionais/E2E com `Cypress` para fluxos de edicao, exclusao, prioridade, filtro e persistencia.
- Possivel reorganizacao da interface HTML/CSS para controles de edicao, exclusao, prioridade e filtros.
