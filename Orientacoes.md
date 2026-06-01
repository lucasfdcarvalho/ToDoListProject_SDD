# To-Do List Application

## Descrição do Projeto

Este projeto tem como objetivo desenvolver uma aplicação web de lista de tarefas (To-Do List), utilizando os conceitos de Spec Driven Development (SDD).

A proposta inicial é criar uma aplicação simples para gerenciamento de tarefas, permitindo que o usuário organize suas atividades diárias de maneira prática e intuitiva.

O sistema será desenvolvido inicialmente com funcionalidades básicas, porém sua estrutura deverá permitir futuras evoluções e melhorias ao longo do projeto.

---

# Objetivos da Primeira Versão

A aplicação deverá permitir que o usuário:

- Cadastre novas tarefas;
- Visualize a lista de tarefas cadastradas;
- Marque tarefas como concluídas.

---

# Funcionalidades Iniciais

## Cadastro de tarefas

O usuário poderá adicionar uma nova tarefa através de um campo de texto e um botão de cadastro.

### Regras

- O campo da tarefa não poderá ser vazio;
- Cada tarefa deverá possuir um identificador único;
- A tarefa será adicionada na lista após o envio.

---

## Listagem de tarefas

A aplicação deverá exibir todas as tarefas cadastradas em uma lista visível ao usuário.

### Regras

- Todas as tarefas cadastradas deverão aparecer na interface;
- A lista deverá ser atualizada automaticamente após o cadastro de uma nova tarefa.

---

## Marcação de conclusão

O usuário poderá marcar uma tarefa como concluída.

### Regras

- A tarefa concluída deverá possuir uma diferenciação visual;
- O status da tarefa deverá ser atualizado imediatamente na interface.

---

# Estrutura Inicial do Projeto

```txt
src/
 ├── index.html
 ├── style.css
 └── script.js
```

# Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript


# Possíveis Evoluções Futuras

A aplicação poderá receber novas funcionalidades nas próximas etapas do projeto, como:

- Edição de tarefas;
- Exclusão de tarefas;
- Definição de prioridade;
- Filtros por status;
- Persistência local de dados;
- Validação avançada de campos;
- Testes automatizados.

# Testes

O projeto deverá conter testes unitários utilizando Vitest ou Jest e testes E2E utilizando Cypress.