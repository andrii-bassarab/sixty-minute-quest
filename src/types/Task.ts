// TODO: Complete the Task interface
// Hint: What properties should a task have?

export interface ITask {
  id: string;
  createdAt: Date;
  title: string;
  description: string;
  priority: Priority;
  dueDate?: Date;
  sortOrder: number;
  completed: boolean;
}

export type Priority = 'high' | 'medium' | 'low';

export type TaskFormData = {
  title: string;
  description: string;
  priority: Priority;
  dueDate?: Date;
  sortOrder: number;
};