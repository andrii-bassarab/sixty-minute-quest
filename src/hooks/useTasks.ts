import { ITask, TaskFormData } from '@/types/Task';
import { useState, useEffect } from 'react';


export const useTasks = () => {
  const [tasks, setTasks] = useState<ITask[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const createTask = (taskData: TaskFormData) => {
    const newTask: ITask = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      completed: false,
      sortOrder: Math.max(...tasks.map(task => task.sortOrder), -1) + 1
    };

    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<ITask>) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, ...updates } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
    clearTasks
  };
};
