import { TASK_FILTERS } from "./task-options.js";

export function filterTasksByStatus(tasks, filter) {
  if (!TASK_FILTERS.includes(filter) || filter === "all") {
    return [...tasks];
  }

  const shouldBeCompleted = filter === "completed";
  return tasks.filter((task) => task.completed === shouldBeCompleted);
}
