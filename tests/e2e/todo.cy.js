function visitApp() {
  cy.visit("/", {
    onBeforeLoad(window) {
      window.localStorage.clear();
    },
  });
}

function setTaskTitle(value) {
  cy.get('[data-testid="task-input"]')
    .should("be.visible")
    .click()
    .invoke("val", value)
    .trigger("input")
    .trigger("change");
}

describe("To-Do List v2", () => {
  it("allows creating and listing a task with default priority", () => {
    visitApp();

    setTaskTitle("Planejar a semana");
    cy.get('[data-testid="task-submit"]').click();

    cy.get('[data-testid="task-list"]').within(() => {
      cy.contains("Planejar a semana").should("be.visible");
      cy.contains("Pendente").should("be.visible");
      cy.contains("Prioridade: Media").should("be.visible");
    });
    cy.get('[data-testid="task-counter"]').should("contain", "1 item");
    cy.get('[data-testid="empty-state"]').should("not.be.visible");
  });

  it("restores tasks after reloading the application", () => {
    visitApp();

    cy.get('[data-testid="task-input"]').type("Persistir tarefa");
    cy.get('[data-testid="task-submit"]').click();
    cy.reload();

    cy.contains("Persistir tarefa").should("be.visible");
    cy.contains("Prioridade: Media").should("be.visible");
  });

  it("shows validation errors for invalid create and edit flows", () => {
    visitApp();

    cy.get('[data-testid="task-submit"]').click();
    cy.get('[data-testid="task-error"]').should("contain", "Informe uma tarefa antes de salvar.");

    cy.get('[data-testid="task-input"]').type("Validar edicao");
    cy.get('[data-testid="task-submit"]').click();
    cy.contains("button", "Editar").click();
    cy.get('[data-testid="edit-task-input"]').clear();
    cy.contains("button", "Salvar").click();

    cy.get('[data-testid="task-error"]').should("contain", "Informe uma tarefa antes de salvar.");
  });

  it("allows editing and changing task priority", () => {
    visitApp();

    cy.get('[data-testid="task-input"]').type("Escrever documentacao");
    cy.get('[data-testid="task-submit"]').click();
    cy.contains("button", "Editar").click();
    cy.get('[data-testid="edit-task-input"]').clear().type("Escrever documentacao final");
    cy.contains("button", "Salvar").click();
    cy.contains("Escrever documentacao final").should("be.visible");

    cy.get('[data-testid="task-item-priority"]').select("high");
    cy.contains("Prioridade: Alta").should("be.visible");
  });

  it("deletes tasks with confirmation and keeps filtered views consistent", () => {
    visitApp();

    cy.get('[data-testid="task-input"]').type("Fazer deploy");
    cy.get('[data-testid="task-submit"]').click();
    cy.get('[data-testid="task-input"]').type("Revisar metricas");
    cy.get('[data-testid="task-submit"]').click();

    cy.contains("Fazer deploy")
      .parents(".task-list__item")
      .within(() => {
        cy.contains("button", "Concluir").click();
      });

    cy.get('[data-testid="filter-completed"]').click();
    cy.contains("Fazer deploy").should("be.visible");
    cy.contains("Revisar metricas").should("not.exist");

    cy.on("window:confirm", () => true);
    cy.contains("Fazer deploy")
      .parents(".task-list__item")
      .within(() => {
        cy.contains("button", "Excluir").click();
      });

    cy.contains("Fazer deploy").should("not.exist");
    cy.get('[data-testid="empty-state"]').should("be.visible");

    cy.get('[data-testid="filter-pending"]').click();
    cy.contains("Revisar metricas").should("be.visible");
  });
});
