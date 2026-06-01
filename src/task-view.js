import {
  TASK_FILTER_LABELS,
  TASK_PRIORITY_LABELS,
  TASK_PRIORITIES,
} from "./task-options.js";

function formatTaskCounter(visibleCount, totalCount) {
  if (visibleCount === totalCount) {
    return `${totalCount} ${totalCount === 1 ? "item" : "itens"}`;
  }

  return `${visibleCount} de ${totalCount} itens`;
}

function createPriorityOptions(selectedPriority) {
  return TASK_PRIORITIES.map(
    (priority) => `
      <option value="${priority}" ${selectedPriority === priority ? "selected" : ""}>
        ${TASK_PRIORITY_LABELS[priority]}
      </option>
    `,
  ).join("");
}

function createTaskListItem(task, state) {
  const { editingTaskId, editingDraftTitle } = state;
  const isEditing = editingTaskId === task.id;
  const listItem = document.createElement("li");
  listItem.className = "task-list__item";
  listItem.dataset.taskId = task.id;
  listItem.dataset.testid = "task-item";

  if (task.completed) {
    listItem.classList.add("task-list__item--completed");
  }

  const content = document.createElement("div");
  content.className = "task-list__content";

  if (isEditing) {
    const editForm = document.createElement("form");
    editForm.className = "task-edit-form";
    editForm.dataset.action = "edit-task-form";
    editForm.dataset.taskId = task.id;

    editForm.innerHTML = `
      <input
        class="task-edit-form__input"
        name="title"
        type="text"
        value="${editingDraftTitle.replace(/"/g, "&quot;")}"
        data-testid="edit-task-input"
      />
      <div class="task-edit-form__actions">
        <button type="submit" class="task-list__button task-list__button--primary">Salvar</button>
        <button type="button" class="task-list__button" data-action="cancel-edit" data-task-id="${task.id}">Cancelar</button>
      </div>
    `;

    content.append(editForm);
  } else {
    const title = document.createElement("span");
    title.className = "task-list__title";
    title.textContent = task.title;

    const meta = document.createElement("div");
    meta.className = "task-list__meta";

    const status = document.createElement("span");
    status.className = "task-list__status";
    status.textContent = task.completed ? "Concluida" : "Pendente";

    const priority = document.createElement("span");
    priority.className = `task-priority-badge task-priority-badge--${task.priority}`;
    priority.textContent = `Prioridade: ${TASK_PRIORITY_LABELS[task.priority]}`;

    meta.append(status, priority);
    content.append(title, meta);
  }

  const controls = document.createElement("div");
  controls.className = "task-list__controls";
  controls.innerHTML = `
    <label class="task-list__priority-control">
      <span>Prioridade</span>
      <select data-action="change-priority" data-task-id="${task.id}" data-testid="task-item-priority">
        ${createPriorityOptions(task.priority)}
      </select>
    </label>
    <div class="task-list__actions">
      <button
        type="button"
        class="task-list__button"
        data-action="complete-task"
        data-task-id="${task.id}"
        ${task.completed ? "disabled" : ""}
      >
        ${task.completed ? "Concluida" : "Concluir"}
      </button>
      ${
        isEditing
          ? ""
          : `<button type="button" class="task-list__button" data-action="edit-task" data-task-id="${task.id}">Editar</button>`
      }
      <button type="button" class="task-list__button task-list__button--danger" data-action="delete-task" data-task-id="${task.id}">
        Excluir
      </button>
    </div>
  `;

  listItem.append(content, controls);

  return listItem;
}

export function createTaskView(elements) {
  const { taskList, emptyState, errorMessage, taskCounter, filterButtons } = elements;

  return {
    render(tasks, state) {
      taskList.replaceChildren(...tasks.map((task) => createTaskListItem(task, state)));
      emptyState.hidden = tasks.length > 0;
      emptyState.textContent =
        state.currentFilter === "all"
          ? "Nenhuma tarefa cadastrada ate o momento."
          : `Nenhuma tarefa encontrada em ${TASK_FILTER_LABELS[state.currentFilter].toLowerCase()}.`;
      taskCounter.textContent = formatTaskCounter(tasks.length, state.totalCount);
      filterButtons.forEach((button) => {
        const isSelected = button.dataset.filter === state.currentFilter;
        button.classList.toggle("filter-button--active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
      });
    },
    showError(message) {
      errorMessage.textContent = message;
    },
    clearError() {
      errorMessage.textContent = "";
    },
  };
}
