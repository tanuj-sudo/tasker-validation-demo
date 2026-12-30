export type TaskStatus = "active" | "completed";

export interface TaskItem {
  id: string;
  title: string;
  category: string;
  status: TaskStatus;
}

export function filterTasksByCategory(tasks: TaskItem[], category: string): TaskItem[] {
  return tasks.filter((task) => task.category === category);
}

export function filterTasksByStatus(tasks: TaskItem[], status: TaskStatus): TaskItem[] {
  return tasks.filter((task) => task.status === status);
}
