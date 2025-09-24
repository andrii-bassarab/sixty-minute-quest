// TODO: Create the TaskCard component
// Requirements:
// - Display task title, description, priority, due date
// - Show completion status
// - Include edit and delete buttons
// - Use proper TypeScript types
// - Apply priority color coding
// - Make it responsive

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ITask } from "@/types/Task";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: ITask;
  onEdit: (task: ITask) => void;
  onDelete: (task: ITask) => void;
}

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  return (
    <Card>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">{task.title}</h3>
            <p className="text-muted-foreground text-sm mt-1">{task.description}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => onEdit(task)}>
              Edit
            </Button>
            <Button variant="destructive" size="sm" onClick={() => onDelete(task)}>
              Delete
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={cn("px-3 py-1 rounded-full text-sm font-medium", {
              "bg-red-100 text-red-700": task.priority === "high",
              "bg-yellow-100 text-yellow-700": task.priority === "medium", 
              "bg-green-100 text-green-700": task.priority === "low"
            })}>
              {task.priority}
            </div>
            {task.dueDate && (
              <span className="text-sm text-muted-foreground">
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Sort Order: {task.sortOrder}
            </span>
            <Button variant="ghost" size="sm" className="hover:bg-green-100">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};