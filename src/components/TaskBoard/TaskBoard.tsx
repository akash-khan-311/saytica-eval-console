"use client";

import { useMemo, useState } from "react";

import { Task } from "@/types/tasks";
import { useTasks } from "@/hooks/useTask";
import { getMyTasks, getStats } from "@/utils/task.utils";
import ClientStats from "./ClientStats";
import RoleToggle from "./RoleToggle";
import TaskCard from "./TaskCard";

export default function TaskBoard() {
  const { tasks, setTasks } = useTasks();
  const [role, setRole] = useState<"annotator" | "client">("annotator");

  const myTasks = useMemo(
    () => getMyTasks(tasks, role),
    [tasks, role]
  );

  const stats = useMemo(() => getStats(tasks), [tasks]);

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });

    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Task Board</h1>

      <RoleToggle role={role} setRole={setRole} />

      {role === "client" && <ClientStats stats={stats} />}

      {role === "annotator" && (
        <div className="space-y-3">
          {myTasks.map((task: Task) => (
            <TaskCard
              key={task.id}
              task={task}
              updateStatus={updateStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}