"use client";

import React from 'react';
import type { Task } from '@/lib/types';
import { TaskItem } from '@/components/task-zenith/task-item';
import { AnimatePresence, motion } from 'framer-motion';
import { Inbox } from 'lucide-react';

type TaskListProps = {
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

export function TaskList({ tasks, onUpdateTask, onDeleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 text-center text-muted-foreground p-8 mt-8 border-2 border-dashed rounded-lg">
        <Inbox className="h-16 w-16" />
        <h3 className="font-headline text-xl font-semibold">No Tasks Found</h3>
        <p>Looks like you're all caught up! Or maybe you want to adjust your filters?</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence>
        {tasks.map(task => (
          <motion.div
            key={task.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full"
          >
            <TaskItem
              task={task}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
