import { describe, expect, it } from "vitest";
import { validateTaskPriority, validateTaskTitle } from "../../src/task-validator.js";

describe("task-validator", () => {
  it("validates required task titles", () => {
    expect(validateTaskTitle("  Revisar PR  ")).toEqual({
      success: true,
      value: "Revisar PR",
    });

    expect(validateTaskTitle("   ")).toEqual({
      success: false,
      error: "Informe uma tarefa antes de salvar.",
    });
  });

  it("validates allowed priority values", () => {
    expect(validateTaskPriority("high")).toEqual({
      success: true,
      value: "high",
    });

    expect(validateTaskPriority("critical")).toEqual({
      success: false,
      error: "Selecione uma prioridade valida.",
    });
  });
});
