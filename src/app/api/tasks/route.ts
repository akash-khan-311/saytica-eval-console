import { NextResponse } from "next/server";
import tasks from "@/data/tasks.json";

export async function GET() {
  const normalizedTasks = tasks.map((task) => ({
    ...task,
    status: task.status || "pending",
    assignedTo: task.assignedTo ?? "unassigned",
  }));

  return NextResponse.json(normalizedTasks);
}