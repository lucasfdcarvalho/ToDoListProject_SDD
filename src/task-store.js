export function createTaskStore(initialTasks = []) {
  const tasks = [...initialTasks];

  return {
    add(task) {
      tasks.push(task);
    },
    getAll() {
      return [...tasks];
    },
    update(taskId, updater) {
      const index = tasks.findIndex((task) => task.id === taskId);

      if (index === -1) {
        return null;
      }

      const currentTask = tasks[index];
      const nextTask = updater(currentTask);
      tasks[index] = nextTask;

      return nextTask;
    },
    remove(taskId) {
      const index = tasks.findIndex((task) => task.id === taskId);

      if (index === -1) {
        return null;
      }

      const [removedTask] = tasks.splice(index, 1);
      return removedTask;
    },
    findById(taskId) {
      return tasks.find((task) => task.id === taskId) ?? null;
    },
  };
}
