import { NextRequest, NextResponse } from "next/server";
import tasks from "@/data/tasks.json";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const body = await req.json();

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  task.status = body.status;

  return NextResponse.json({
    message: "Task updated successfully",
    task,
  });
}
