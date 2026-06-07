import { Task } from "@/types/tasks";


export function getMyTasks(tasks: Task[], role: string) {
  if (role === "annotator") {
    return tasks.filter((t) => t.assignedTo === "u_annotator");
  }
  return tasks;
}

export function getStats(tasks: Task[]) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;

  return {
    total,
    done,
    pending: tasks.filter((t) => t.status === "pending").length,
    in_progress: tasks.filter((t) => t.status === "in_progress").length,
    progress: total ? Math.round((done / total) * 100) : 0,
  };
}