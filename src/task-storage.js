import { TASK_PRIORITIES } from "./task-options.js";

const STORAGE_KEY = "todo-list:tasks:v2";

function isValidTask(task) {
  if (!task || typeof task !== "object") {
    return false;
  }

  return (
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.completed === "boolean" &&
    TASK_PRIORITIES.includes(task.priority) &&
    typeof task.createdAt === "string" &&
    typeof task.updatedAt === "string"
  );
}

export function createTaskStorage(storage = globalThis.localStorage) {
  return {
    loadTasks() {
      if (!storage) {
        return [];
      }

      try {
        const rawValue = storage.getItem(STORAGE_KEY);

        if (!rawValue) {
          return [];
        }

        const parsedValue = JSON.parse(rawValue);

        if (!Array.isArray(parsedValue)) {
          return [];
        }

        return parsedValue.every(isValidTask) ? parsedValue : [];
      } catch {
        return [];
      }
    },
    saveTasks(tasks) {
      if (!storage) {
        return;
      }

      storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    },
  };
}

export { STORAGE_KEY };
