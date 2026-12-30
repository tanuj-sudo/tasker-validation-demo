import { filterTasksByCategory, filterTasksByStatus, TaskItem } from "./taskerFilters";

const sampleTasks: TaskItem[] = [
  { id: "1", title: "Review PR", category: "Home", status: "active" },
  { id: "2", title: "Archive notes", category: "Home", status: "completed" },
];

export function runSmokeChecks(): boolean {
  const homeTasks = filterTasksByCategory(sampleTasks, "Home");
  const doneTasks = filterTasksByStatus(homeTasks, "completed");
  return homeTasks.length === 2 && doneTasks.length === 1;
}
# this is check demo for release readfyness
