import { TASK_PRIORITIES } from "./task-options.js";

function normalizeTitle(title) {
  return String(title ?? "").trim();
}

export function validateTaskTitle(title) {
  const normalizedTitle = normalizeTitle(title);

  if (!normalizedTitle) {
    return {
      success: false,
      error: "Informe uma tarefa antes de salvar.",
    };
  }

  return {
    success: true,
    value: normalizedTitle,
  };
}

export function validateTaskPriority(priority) {
  if (!TASK_PRIORITIES.includes(priority)) {
    return {
      success: false,
      error: "Selecione uma prioridade valida.",
    };
  }

  return {
    success: true,
    value: priority,
  };
}
