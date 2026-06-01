## 1. Setup da base da aplicacao

- [x] 1.1 Criar a estrutura inicial em `src/` com `index.html`, `style.css` e arquivos JavaScript modulares para estado, regras de negocio e renderizacao
- [x] 1.2 Configurar a execucao local da aplicacao e os scripts necessarios para rodar testes unitarios com `Vitest` e funcionais com `Cypress`

## 2. Cadastro de tarefas com TDD

- [x] 2.1 Escrever testes unitarios para validar criacao de tarefa, rejeicao de valor vazio e geracao de identificador unico
- [x] 2.2 Implementar o modulo de gerenciamento de tarefas em memoria para fazer os testes unitarios de cadastro passarem
- [x] 2.3 Escrever teste funcional cobrindo o fluxo de cadastrar uma nova tarefa pela interface
- [x] 2.4 Implementar formulario e integracao com o DOM para fazer o teste funcional de cadastro passar

## 3. Listagem de tarefas com TDD

- [x] 3.1 Escrever testes unitarios para garantir que a colecao em memoria retorna todas as tarefas cadastradas
- [x] 3.2 Implementar ou ajustar a leitura do estado para suportar listagem consistente
- [x] 3.3 Escrever teste funcional cobrindo a exibicao da lista apos o cadastro de tarefas
- [x] 3.4 Implementar a renderizacao da lista no DOM e a atualizacao imediata apos cadastro

## 4. Conclusao de tarefas com TDD

- [x] 4.1 Escrever testes unitarios para validar a atualizacao do status de uma tarefa para concluida
- [x] 4.2 Implementar a operacao de conclusao no modulo de tarefas em memoria
- [x] 4.3 Escrever teste funcional cobrindo a marcacao de tarefa como concluida e sua diferenciacao visual
- [x] 4.4 Implementar a acao de concluir tarefa na interface e aplicar estilo visual de concluida

## 5. Validacao final

- [x] 5.1 Executar e validar toda a suite de testes unitarios da v1
- [x] 5.2 Executar e validar toda a suite de testes funcionais da v1
- [x] 5.3 Revisar se cada comportamento implementado nesta change possui cobertura automatizada correspondente
