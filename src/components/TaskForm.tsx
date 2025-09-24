// TODO: Create the TaskForm component
// Requirements:
// - Form fields: title (required), description (optional), priority dropdown, due date
// - Form validation with error messages
// - Handle form submission
// - Clear form after successful submission
// - Use controlled components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TaskFormData, Priority, ITask } from "@/types/Task";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  priority: z.enum(["high", "medium", "low"] as const),
  dueDate: z.date(),
  sortOrder: z.number().optional(),
});

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
  handleCancel: () => void;
  editingTask?: ITask | null;
}

export const TaskForm = ({
  onSubmit: externalSubmit,
  handleCancel,
  editingTask,
}: TaskFormProps) => {
  const isEditing = !!editingTask;

  const defaultValues = isEditing
    ? {
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate,
        sortOrder: editingTask.sortOrder,
      }
    : {
        priority: "medium" as Priority,
      };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues,
  });

  const onSubmit = (data: TaskFormData) => {
    externalSubmit(data);
    reset();
  };

  const onCancel = () => {
    handleCancel();
    reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditing ? "Edit Task" : "Add New Task"}</CardTitle>
        <CardDescription>
          {isEditing
            ? "Edit an existing task"
            : "Create a new task to manage your work"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              placeholder="Task title..."
              {...register("title")}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Task description..."
              {...register("description")}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              onValueChange={(value: Priority) => setValue("priority", value)}
              defaultValue="medium"
            >
              <SelectTrigger>
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              {...register("dueDate", {
                setValueAs: (value) => (value ? new Date(value) : undefined),
              })}
            />
          </div>

          {isEditing && (
            <div className="space-y-2">
              <Label htmlFor="dueDate">Sort Order</Label>
              <Input
                id="sortOrder"
                type="number"
                {...register("sortOrder", {
                  setValueAs: (value) => (value ? Number(value) : undefined),
                })}
              />
            </div>
          )}

          <div className="flex gap-2">
            <Button type="submit">Add Task</Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
