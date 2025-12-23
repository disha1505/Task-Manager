"use client";

import React, { useState, useMemo, useTransition } from 'react';
import { Plus } from 'lucide-react';

import type { Task, TaskFilter } from '@/lib/types';
import { mockTasks } from '@/lib/mock-data';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

import { AppHeader } from '@/components/task-zenith/app-header';
import { TaskList } from '@/components/task-zenith/task-list';
import { AddTaskForm } from '@/components/task-zenith/add-task-form';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setFormOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleAddTask = (newTaskData: Omit<Task, 'id' | 'status'>) => {
    startTransition(() => {
      const newTask: Task = {
        ...newTaskData,
        id: Date.now().toString(),
        status: 'Pending'
      };
      setTasks(prevTasks => [newTask, ...prevTasks]);
    });
    setFormOpen(false);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    startTransition(() => {
      setTasks(prevTasks =>
        prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
      );
    });
  };

  const handleDeleteTask = (taskId: string) => {
    startTransition(() => {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    });
  };
  
  const filteredTasks = useMemo(() => {
    return tasks
      .filter(task => {
        if (filter === 'all') return true;
        return task.status.toLowerCase() === filter;
      })
      .filter(task => {
        if (!searchTerm) return true;
        const search = searchTerm.toLowerCase();
        return (
          task.title.toLowerCase().includes(search) ||
          (task.description && task.description.toLowerCase().includes(search))
        );
      });
  }, [tasks, filter, searchTerm]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <AppHeader
        filter={filter}
        onFilterChange={setFilter}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-headline text-2xl md:text-3xl font-bold">
            Your Tasks
          </h2>
          <Dialog open={isFormOpen} onOpenChange={setFormOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Add a new task</DialogTitle>
                <DialogDescription>
                  What do you need to get done?
                </DialogDescription>
              </DialogHeader>
              <AddTaskForm onAddTask={handleAddTask} />
            </DialogContent>
          </Dialog>
        </div>
        <TaskList
          tasks={filteredTasks}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      </main>
    </div>
  );
}
