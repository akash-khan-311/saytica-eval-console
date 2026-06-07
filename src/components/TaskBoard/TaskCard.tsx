import { Card } from "@/components/ui/card";
import { Task } from "@/types/tasks";

export default function TaskCard({
  task,
  updateStatus,
}: {
  task: Task;
  updateStatus: (id: string, status: string) => void;
}) {
  return (
    <Card className="p-4 flex justify-between">
      <div>
        <h3 className="font-medium">{task.title}</h3>
        <p className="text-xs text-gray-500">{task.projectName}</p>
      </div>

      <select
        value={task.status}
        onChange={(e) => updateStatus(task.id, e.target.value)}
        className="border rounded px-2"
      >
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </Card>
  );
}
