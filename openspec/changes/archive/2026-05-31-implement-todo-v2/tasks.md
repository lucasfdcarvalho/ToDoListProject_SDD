## 1. Preparacao da base da v2

- [x] 1.1 Evoluir o modelo de tarefa para suportar prioridade e metadados de atualizacao
- [x] 1.2 Criar modulos dedicados para validacao e persistencia local sem acoplar `main.js` ao `localStorage`

## 2. Persistencia local com TDD

- [x] 2.1 Escrever testes unitarios para salvar, restaurar e tratar dados invalidos do armazenamento local
- [x] 2.2 Implementar a camada de persistencia local para leitura e escrita segura da colecao de tarefas
- [x] 2.3 Escrever teste funcional cobrindo a restauracao de tarefas apos recarregar a aplicacao
- [x] 2.4 Integrar a inicializacao da aplicacao com a restauracao e persistencia automatica dos dados

## 3. Validacao compartilhada com TDD

- [x] 3.1 Escrever testes unitarios para validar titulo obrigatorio e prioridade permitida em criacao e edicao
- [x] 3.2 Implementar o modulo de validacao reutilizavel para cadastro e edicao de tarefas
- [x] 3.3 Escrever teste funcional cobrindo exibicao de erro ao tentar cadastrar ou editar tarefa com campo obrigatorio invalido
- [x] 3.4 Integrar a validacao compartilhada aos fluxos da interface

## 4. Edicao de tarefas com TDD

- [x] 4.1 Escrever testes unitarios para atualizar titulo sem alterar identificador e persistir a mudanca
- [x] 4.2 Implementar a operacao de edicao no dominio das tarefas
- [x] 4.3 Escrever teste funcional cobrindo edicao de uma tarefa existente pela interface
- [x] 4.4 Implementar controles e estado visual de edicao na interface

## 5. Exclusao de tarefas com TDD

- [x] 5.1 Escrever testes unitarios para remover tarefa existente e falhar com seguranca quando a tarefa nao existir
- [x] 5.2 Implementar a operacao de exclusao no dominio e refletir a remocao na persistencia
- [x] 5.3 Escrever teste funcional cobrindo exclusao de tarefa e atualizacao imediata da lista
- [x] 5.4 Implementar o fluxo de exclusao com confirmacao na interface

## 6. Prioridade de tarefas com TDD

- [x] 6.1 Escrever testes unitarios para aplicar prioridade padrao, aceitar prioridades validas e rejeitar valores invalidos
- [x] 6.2 Implementar criacao e atualizacao de prioridade no dominio das tarefas
- [x] 6.3 Escrever teste funcional cobrindo criacao ou alteracao de prioridade e sua diferenciacao visual
- [x] 6.4 Implementar controles de prioridade e estilos visuais correspondentes

## 7. Filtros por status com TDD

- [x] 7.1 Escrever testes unitarios para filtrar tarefas por `all`, `pending` e `completed`
- [x] 7.2 Implementar a regra de consulta por status sem alterar a colecao original
- [x] 7.3 Escrever teste funcional cobrindo troca de filtros e consistencia da lista apos mutacoes
- [x] 7.4 Implementar os controles de filtro e o recalc da lista visivel na interface

## 8. Validacao final

- [x] 8.1 Executar e validar toda a suite de testes unitarios da v2
- [x] 8.2 Executar e validar toda a suite de testes funcionais da v2
- [x] 8.3 Revisar se cada comportamento introduzido na v2 possui cobertura automatizada correspondente
