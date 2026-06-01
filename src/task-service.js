import { filterTasksByStatus } from "./task-filters.js";
import { validateTaskPriority, validateTaskTitle } from "./task-validator.js";

function createTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createTimestamp() {
  return new Date().toISOString();
}

function createUpdatedTimestamp(previousTimestamp) {
  const now = Date.now();
  const previous = Date.parse(previousTimestamp);

  if (Number.isNaN(previous) || now > previous) {
    return new Date(now).toISOString();
  }

  return new Date(previous + 1).toISOString();
}

function persistTasks(store, storage) {
  storage?.saveTasks(store.getAll());
}

export function createTaskService(store, options = {}) {
  const { storage } = options;

  return {
    createTask({ title, priority = "medium" }) {
      const titleValidation = validateTaskTitle(title);

      if (!titleValidation.success) {
        return titleValidation;
      }

      const priorityValidation = validateTaskPriority(priority);

      if (!priorityValidation.success) {
        return priorityValidation;
      }

      const timestamp = createTimestamp();
      const task = {
        id: createTaskId(),
        title: titleValidation.value,
        completed: false,
        priority: priorityValidation.value,
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      store.add(task);
      persistTasks(store, storage);

      return {
        success: true,
        task,
      };
    },
    getTasks() {
      return store.getAll();
    },
    getFilteredTasks(filter) {
      return filterTasksByStatus(store.getAll(), filter);
    },
    completeTask(taskId) {
      const updatedTask = store.update(taskId, (task) => ({
        ...task,
        completed: true,
        updatedAt: createUpdatedTimestamp(task.updatedAt),
      }));

      if (!updatedTask) {
        return {
          success: false,
          error: "Tarefa nao encontrada.",
        };
      }

      persistTasks(store, storage);

      return {
        success: true,
        task: updatedTask,
      };
    },
    updateTask(taskId, updates) {
      const task = store.findById(taskId);

      if (!task) {
        return {
          success: false,
          error: "Tarefa nao encontrada.",
        };
      }

      const titleValidation = validateTaskTitle(updates.title);

      if (!titleValidation.success) {
        return titleValidation;
      }

      const updatedTask = store.update(taskId, (currentTask) => ({
        ...currentTask,
        title: titleValidation.value,
        updatedAt: createUpdatedTimestamp(currentTask.updatedAt),
      }));

      persistTasks(store, storage);

      return {
        success: true,
        task: updatedTask,
      };
    },
    deleteTask(taskId) {
      const removedTask = store.remove(taskId);

      if (!removedTask) {
        return {
          success: false,
          error: "Tarefa nao encontrada.",
        };
      }

      persistTasks(store, storage);

      return {
        success: true,
        task: removedTask,
      };
    },
    updateTaskPriority(taskId, priority) {
      const task = store.findById(taskId);

      if (!task) {
        return {
          success: false,
          error: "Tarefa nao encontrada.",
        };
      }

      const priorityValidation = validateTaskPriority(priority);

      if (!priorityValidation.success) {
        return priorityValidation;
      }

      const updatedTask = store.update(taskId, (currentTask) => ({
        ...currentTask,
        priority: priorityValidation.value,
        updatedAt: createUpdatedTimestamp(currentTask.updatedAt),
      }));

      persistTasks(store, storage);

      return {
        success: true,
        task: updatedTask,
      };
    },
  };
}
