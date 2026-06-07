import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Saytica Eval Console</h1>

        <p className="text-gray-600 mt-2">
          AI Model Leaderboard & Task Management System
        </p>
      </div>

      {/* Cards Navigation */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link href="/leaderboard">
          <Card className="p-6 hover:shadow-md transition cursor-pointer">
            <h2 className="text-xl font-semibold">Model Leaderboard</h2>
            <p className="text-sm text-gray-500 mt-2">
              Compare AI models by accuracy, latency, and cost
            </p>
          </Card>
        </Link>

        <Link href="/task-board">
          <Card className="p-6 hover:shadow-md transition cursor-pointer">
            <h2 className="text-xl font-semibold">Task Board</h2>
            <p className="text-sm text-gray-500 mt-2">
              Manage annotation tasks with role-based view
            </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
