import { describe, expect, it } from "vitest";
import { createTaskStorage, STORAGE_KEY } from "../../src/task-storage.js";

function createMemoryStorage(initialValue = null) {
  const values = new Map();

  if (initialValue !== null) {
    values.set(STORAGE_KEY, initialValue);
  }

  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
  };
}

const validTasks = [
  {
    id: "1",
    title: "Planejar a semana",
    completed: false,
    priority: "medium",
    createdAt: "2026-05-31T00:00:00.000Z",
    updatedAt: "2026-05-31T00:00:00.000Z",
  },
];

describe("createTaskStorage", () => {
  it("saves tasks in local storage", () => {
    const storageAdapter = createMemoryStorage();
    const storage = createTaskStorage(storageAdapter);

    storage.saveTasks(validTasks);

    expect(storageAdapter.getItem(STORAGE_KEY)).toBe(JSON.stringify(validTasks));
  });

  it("restores valid tasks from local storage", () => {
    const storage = createTaskStorage(createMemoryStorage(JSON.stringify(validTasks)));

    expect(storage.loadTasks()).toEqual(validTasks);
  });

  it("returns an empty list for malformed payloads", () => {
    const storage = createTaskStorage(createMemoryStorage("{bad json"));

    expect(storage.loadTasks()).toEqual([]);
  });

  it("returns an empty list for invalid task structures", () => {
    const invalidPayload = JSON.stringify([{ id: "1", title: "Sem prioridade" }]);
    const storage = createTaskStorage(createMemoryStorage(invalidPayload));

    expect(storage.loadTasks()).toEqual([]);
  });
});
