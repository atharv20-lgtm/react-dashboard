import { initialTasks } from "./data";

export function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);

    if (value === null) {
      return fallback;
    }

    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn("Browser storage unavailable. Changes will last for this visit only.");
  }
}

export function loadTasks() {
  const tasks = load("nexus.tasks", initialTasks);

  if (!Array.isArray(tasks)) {
    return initialTasks;
  }

  for (const task of tasks) {
    if (!task || typeof task.title !== "string") {
      return initialTasks;
    }
  }

  return tasks.map((task, index) => ({
    id: task.id || index + 1,
    title: task.title,
    due: task.due,
    priority: task.priority,
    done: task.done === true
  }));
}
