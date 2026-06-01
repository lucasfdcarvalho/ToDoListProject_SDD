import { describe, expect, it, vi } from "vitest";
import { createTaskService } from "../../src/task-service.js";
import { createTaskStore } from "../../src/task-store.js";

function createService(initialTasks = []) {
  const saveTasks = vi.fn();
  const store = createTaskStore(initialTasks);
  const service = createTaskService(store, {
    storage: { saveTasks },
  });

  return { service, saveTasks };
}

describe("createTaskService", () => {
  it("creates a task with default priority and timestamps", () => {
    const { service, saveTasks } = createService();

    const result = service.createTask({ title: "Planejar sprint" });

    expect(result.success).toBe(true);
    expect(result.task.priority).toBe("medium");
    expect(result.task.completed).toBe(false);
    expect(result.task.createdAt).toEqual(result.task.updatedAt);
    expect(saveTasks).toHaveBeenCalledTimes(1);
  });

  it("rejects empty task titles", () => {
    const { service } = createService();

    const result = service.createTask({ title: "   " });

    expect(result).toEqual({
      success: false,
      error: "Informe uma tarefa antes de salvar.",
    });
  });

  it("rejects invalid priority values", () => {
    const { service } = createService();

    const result = service.createTask({ title: "Ler feedbacks", priority: "urgent" });

    expect(result).toEqual({
      success: false,
      error: "Selecione uma prioridade valida.",
    });
  });

  it("updates a task title without changing its identifier", () => {
    const { service } = createService();
    const created = service.createTask({ title: "Estudar" }).task;

    const result = service.updateTask(created.id, { title: "Estudar Vitest" });

    expect(result.success).toBe(true);
    expect(result.task.id).toBe(created.id);
    expect(result.task.title).toBe("Estudar Vitest");
    expect(result.task.updatedAt).not.toBe(created.updatedAt);
  });

  it("deletes an existing task safely", () => {
    const { service } = createService();
    const firstTask = service.createTask({ title: "Tarefa 1" }).task;

    const deleteResult = service.deleteTask(firstTask.id);

    expect(deleteResult.success).toBe(true);
    expect(service.getTasks()).toEqual([]);
  });

  it("fails safely when deleting an unknown task", () => {
    const { service } = createService();

    const deleteResult = service.deleteTask("missing");

    expect(deleteResult).toEqual({
      success: false,
      error: "Tarefa nao encontrada.",
    });
  });

  it("updates task priority with valid values", () => {
    const { service } = createService();
    const created = service.createTask({ title: "Priorizar backlog", priority: "low" }).task;

    const result = service.updateTaskPriority(created.id, "high");

    expect(result.success).toBe(true);
    expect(result.task.priority).toBe("high");
  });

  it("filters tasks by status without changing the original collection", () => {
    const { service } = createService();
    const firstTask = service.createTask({ title: "Pendente" }).task;
    const secondTask = service.createTask({ title: "Concluida" }).task;
    service.completeTask(secondTask.id);

    const allTasks = service.getFilteredTasks("all");
    const pendingTasks = service.getFilteredTasks("pending");
    const completedTasks = service.getFilteredTasks("completed");

    expect(allTasks).toHaveLength(2);
    expect(pendingTasks.map((task) => task.id)).toEqual([firstTask.id]);
    expect(completedTasks.map((task) => task.id)).toEqual([secondTask.id]);
    expect(service.getTasks()).toHaveLength(2);
  });
});
