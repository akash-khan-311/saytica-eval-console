/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ClientStats({ stats }: any) {
  return (
    <Card className="p-4 space-y-3">
      <h2 className="font-semibold">Project Progress</h2>

      <Progress value={stats.progress} />

      <div className="grid grid-cols-2 gap-2 text-sm">
        <p>Total: {stats.total}</p>
        <p>Done: {stats.done}</p>
        <p>Pending: {stats.pending}</p>
        <p>In Progress: {stats.in_progress}</p>
      </div>

      <p className="text-xs text-gray-500">Completion: {stats.progress}%</p>
    </Card>
  );
}
