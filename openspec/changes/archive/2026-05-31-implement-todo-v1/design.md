## Context

O projeto iniciara com uma aplicacao web pequena, desenvolvida com HTML5, CSS3 e JavaScript, sem backend e sem persistencia de dados nesta primeira versao. Embora o escopo funcional seja reduzido, a estrutura precisa permitir evolucoes futuras sem concentrar regras de negocio e manipulacao de interface em um unico arquivo.

O repositorio ja possui `Vitest` e `Cypress`, o que favorece a adocao de TDD desde o inicio. A principal restricao tecnica da v1 e manter a implementacao simples, em memoria, sem adicionar frameworks ou camadas desnecessarias.

## Goals / Non-Goals

**Goals:**
- Implementar cadastro, listagem e conclusao de tarefas com atualizacao imediata na interface.
- Separar regras de negocio, gerenciamento de estado e renderizacao DOM em modulos JavaScript independentes.
- Tornar as regras centrais testaveis por meio de testes unitarios.
- Validar os fluxos principais da experiencia do usuario por meio de testes funcionais/E2E.
- Estabelecer uma disciplina de TDD em que cada alteracao funcional seja acompanhada de testes antes da conclusao da entrega.

**Non-Goals:**
- Persistencia local com `localStorage`, banco de dados ou APIs.
- Edicao, exclusao, filtros ou priorizacao de tarefas.
- Uso de frameworks frontend ou bibliotecas de gerenciamento de estado.
- Suporte multiusuario ou sincronizacao entre sessoes.

## Decisions

### Usar JavaScript modular com responsabilidades separadas

A implementacao sera dividida entre modulos de dominio/servico, estado e interface. Essa escolha reduz acoplamento e facilita testes isolados para regras como validacao, criacao de identificador e mudanca de status.

Alternativas consideradas:
- Colocar toda a logica em `script.js`: mais rapido no curto prazo, mas pior para manutencao e testes.
- Adotar framework frontend: desnecessario para o escopo da v1.

### Manter o estado em memoria durante a sessao

As tarefas serao armazenadas em uma estrutura simples em memoria, suficiente para a primeira versao e coerente com o escopo definido. Isso reduz complexidade e mantem o foco no fluxo principal.

Alternativas consideradas:
- `localStorage`: util para experiencia do usuario, mas adiciona preocupacoes extras de serializacao e restauracao que nao sao obrigatorias na v1.
- Backend/API: fora do escopo atual.

### Renderizar a lista a partir do estado

A interface sera atualizada a partir do estado atual de tarefas, em vez de espalhar alteracoes incrementais e manuais pelo DOM sem uma fonte clara de verdade. Isso deixa o comportamento mais previsivel e reduz inconsistencias entre dados e interface.

Alternativas consideradas:
- Atualizar apenas o item afetado no DOM: pode funcionar, mas aumenta o risco de divergencia e dificulta o raciocinio inicial.

### Adotar TDD com dois niveis de validacao

As regras de negocio serao cobertas por testes unitarios em `Vitest`, enquanto os fluxos do usuario serao validados com `Cypress`. Cada alteracao funcional devera incluir ou atualizar ambos os niveis de teste quando aplicavel.

Alternativas consideradas:
- Testar apenas via E2E: cobertura lenta e menos precisa para regras internas.
- Testar apenas unitariamente: nao garante integracao correta da interface.

## Risks / Trade-offs

- [Estado somente em memoria] -> Ao recarregar a pagina, as tarefas serao perdidas. Mitigacao: documentar claramente esse limite e deixar a base pronta para persistencia futura.
- [TDD pode elevar o esforco inicial] -> A primeira entrega pode levar um pouco mais, mas a mitigacao e usar testes pequenos, diretos e alinhados aos cenarios do spec.
- [Renderizacao completa da lista] -> Pode ser menos eficiente que atualizacoes pontuais, mas e aceitavel para o volume da v1 e simplifica a manutencao.
- [Sem framework] -> Exige disciplina manual na organizacao dos modulos. Mitigacao: manter contratos simples entre estado, servico e view.
