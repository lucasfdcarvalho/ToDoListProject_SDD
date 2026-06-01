import { createTaskService } from "./task-service.js";
import { createTaskStorage } from "./task-storage.js";
import { createTaskStore } from "./task-store.js";
import { createTaskView } from "./task-view.js";
import { TASK_FILTERS } from "./task-options.js";

function getRequiredElement(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(`Elemento nao encontrado: ${selector}`);
  }

  return element;
}

const storage = createTaskStorage(window.localStorage);
const store = createTaskStore(storage.loadTasks());
const service = createTaskService(store, { storage });

const form = getRequiredElement('[data-testid="task-form"]');
const input = getRequiredElement('[data-testid="task-input"]');
const priorityInput = getRequiredElement('[data-testid="task-priority"]');
const taskList = getRequiredElement('[data-testid="task-list"]');
const emptyState = getRequiredElement('[data-testid="empty-state"]');
const errorMessage = getRequiredElement('[data-testid="task-error"]');
const taskCounter = getRequiredElement('[data-testid="task-counter"]');
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));

const view = createTaskView({
  taskList,
  emptyState,
  errorMessage,
  taskCounter,
  filterButtons,
});

let currentFilter = "all";
let editingTaskId = null;
let editingDraftTitle = "";

function resetEditingState() {
  editingTaskId = null;
  editingDraftTitle = "";
}

function refreshTasks() {
  const allTasks = service.getTasks();
  const filteredTasks = service.getFilteredTasks(currentFilter);

  view.render(filteredTasks, {
    currentFilter,
    editingTaskId,
    editingDraftTitle,
    totalCount: allTasks.length,
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const result = service.createTask({
    title: input.value,
    priority: priorityInput.value,
  });

  if (!result.success) {
    view.showError(result.error);
    return;
  }

  view.clearError();
  input.value = "";
  priorityInput.value = "medium";
  refreshTasks();
  input.focus();
});

taskList.addEventListener("submit", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLFormElement) || target.dataset.action !== "edit-task-form") {
    return;
  }

  event.preventDefault();

  const formData = new FormData(target);
  editingDraftTitle = String(formData.get("title") ?? "");

  const result = service.updateTask(target.dataset.taskId, {
    title: editingDraftTitle,
  });

  if (!result.success) {
    view.showError(result.error);
    refreshTasks();
    return;
  }

  resetEditingState();
  view.clearError();
  refreshTasks();
});

taskList.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  if (target.dataset.action !== "complete-task") {
    if (target.dataset.action === "edit-task") {
      const task = service.getTasks().find((item) => item.id === target.dataset.taskId);

      if (!task) {
        view.showError("Tarefa nao encontrada.");
        return;
      }

      editingTaskId = task.id;
      editingDraftTitle = task.title;
      view.clearError();
      refreshTasks();
      return;
    }

    if (target.dataset.action === "cancel-edit") {
      resetEditingState();
      view.clearError();
      refreshTasks();
      return;
    }

    if (target.dataset.action === "delete-task") {
      const confirmed = window.confirm("Deseja realmente excluir esta tarefa?");

      if (!confirmed) {
        return;
      }

      const result = service.deleteTask(target.dataset.taskId);

      if (!result.success) {
        view.showError(result.error);
        return;
      }

      if (editingTaskId === target.dataset.taskId) {
        resetEditingState();
      }

      view.clearError();
      refreshTasks();
    }

    return;
  }

  const result = service.completeTask(target.dataset.taskId);

  if (!result.success) {
    view.showError(result.error);
    return;
  }

  view.clearError();
  refreshTasks();
});

taskList.addEventListener("change", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLSelectElement) || target.dataset.action !== "change-priority") {
    return;
  }

  const result = service.updateTaskPriority(target.dataset.taskId, target.value);

  if (!result.success) {
    view.showError(result.error);
    refreshTasks();
    return;
  }

  view.clearError();
  refreshTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!TASK_FILTERS.includes(button.dataset.filter)) {
      return;
    }

    currentFilter = button.dataset.filter;
    refreshTasks();
  });
});

refreshTasks();
