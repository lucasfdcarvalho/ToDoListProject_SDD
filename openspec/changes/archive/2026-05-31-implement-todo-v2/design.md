## Context

A v1 estabeleceu uma base funcional em JavaScript modular com separacao entre estado, regras de negocio e renderizacao do DOM. A v2 precisa evoluir essa base com funcionalidades mais ricas de manipulacao de tarefas, sem perder a simplicidade da arquitetura nem a disciplina de TDD adotada desde o inicio.

As novas demandas afetam varios pontos do sistema ao mesmo tempo: modelo da tarefa, validacao, persistencia, renderizacao e fluxos de interacao do usuario. Tambem passam a existir estados derivados, como lista filtrada e dados restaurados do `localStorage`, o que justifica um desenho tecnico mais explicito antes da implementacao.

## Goals / Non-Goals

**Goals:**
- Permitir editar, excluir e definir prioridade das tarefas.
- Permitir filtrar tarefas por status sem alterar a colecao original.
- Tornar a validacao de campos obrigatorios reutilizavel entre cadastro e edicao.
- Persistir tarefas no `localStorage` e restaurar o estado ao iniciar a aplicacao.
- Estruturar a implementacao de forma incremental com TDD, cobrindo regras de negocio e fluxos de interface.
- Produzir especificacoes testaveis com descricao funcional, regras de negocio, criterios de aceite e cenarios de uso.

**Non-Goals:**
- Sincronizacao remota ou backend.
- Autenticacao, multiusuario ou compartilhamento.
- Filtros avancados por prioridade, texto ou data.
- Reordenacao manual de tarefas.
- Persistencia em IndexedDB ou banco de dados.

## Decisions

### Evoluir o modelo de tarefa com prioridade e metadados de atualizacao

Cada tarefa passara a conter ao menos `id`, `title`, `completed`, `priority` e `updatedAt`. A prioridade sera tratada como enum logico (`low`, `medium`, `high`) e tera valor padrao `medium`.

Alternativas consideradas:
- Persistir prioridade como numero: menos legivel para manutencao e testes.
- Manter apenas `title` e `completed`: insuficiente para os requisitos da v2.

### Centralizar validacao em um modulo dedicado

As regras de validacao nao devem ficar duplicadas entre cadastro e edicao. Um modulo dedicado reduz repeticao, torna mensagens consistentes e facilita testes unitarios pequenos e diretos.

Alternativas consideradas:
- Validar apenas no manipulador do formulario: gera acoplamento com o DOM e repete regras.
- Validar apenas no service sem extracao: funciona, mas dificulta evolucao das regras.

### Introduzir um modulo de persistencia para `localStorage`

O acesso ao `localStorage` sera encapsulado em um modulo proprio, responsavel por salvar, restaurar e tratar dados invalidos sem derrubar a aplicacao. O service consumira esse modulo em vez de acessar o browser storage diretamente.

Alternativas consideradas:
- Ler e escrever `localStorage` direto em `main.js`: aumenta acoplamento da interface com persistencia.
- Persistir somente no unload: arriscado e menos previsivel.

### Tratar filtros como estado de visualizacao

O filtro selecionado sera mantido como estado da interface e aplicado sobre a colecao atual retornada pelo dominio. Isso preserva a lista original e simplifica operacoes como editar, concluir e excluir sem perder consistencia.

Alternativas consideradas:
- Alterar a colecao armazenada para refletir apenas o subconjunto filtrado: incorreto e sujeito a perda de dados.
- Implementar filtros direto no DOM sem estado intermediario: dificulta previsibilidade e testes.

### Implementar TDD em camadas

Cada funcionalidade da v2 sera conduzida em ciclos pequenos: testes unitarios das regras, implementacao do dominio, testes funcionais do fluxo do usuario, integracao com a interface e refino. Persistencia e validacao devem vir cedo porque sustentam varias outras funcionalidades.

Alternativas consideradas:
- Construir toda a interface antes dos testes: aumenta risco de retrabalho.
- Validar apenas por E2E: lento e menos preciso para regras de negocio.

## Risks / Trade-offs

- [Persistencia local com schema evolutivo] -> Dados antigos ou corrompidos podem quebrar a leitura. Mitigacao: validar payload restaurado e voltar para lista vazia quando necessario.
- [Edicao inline aumenta complexidade visual] -> Mais estados na interface podem introduzir bugs. Mitigacao: manter somente um item em modo de edicao por vez e cobrir fluxos com Cypress.
- [Filtros combinados com mutacoes] -> Editar ou excluir itens filtrados pode causar inconsistencias visuais. Mitigacao: recalcular a lista visivel a cada mudanca de estado.
- [Maior superficie de testes] -> A v2 expande o numero de cenarios. Mitigacao: agrupar os testes por comportamento e implementar em incrementos pequenos.

## Migration Plan

1. Evoluir o modelo da tarefa e a camada de persistencia local.
2. Introduzir validacao compartilhada para cadastro e edicao.
3. Implementar operacoes de edicao, exclusao e prioridade no service.
4. Atualizar a interface para suportar filtros e novos controles.
5. Rodar suites unitarias e funcionais a cada incremento.

Como a aplicacao ainda e local e sem deploy formal, rollback significa reverter os modulos alterados e o schema persistido pode ser descartado com limpeza do `localStorage`.

## Open Questions

- A edicao deve ser inline no item ou em um formulario separado? A recomendacao atual e inline.
- A exclusao deve exigir confirmacao modal, `confirm()` nativo ou confirmacao contextual? A recomendacao atual e confirmacao simples antes de remover.
- O filtro selecionado deve ser persistido ou apenas o conjunto de tarefas? A recomendacao atual e considerar isso opcional e tratar primeiro apenas a persistencia das tarefas.
