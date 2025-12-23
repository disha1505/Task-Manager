"use client";

import React, { useState } from 'react';
import { Edit, Trash2, MoreVertical, Tags, Calendar, Flag, CheckCircle, Circle, AlertTriangle } from 'lucide-react';
import type { Task } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { EditTaskForm } from './edit-task-form';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

type TaskItemProps = {
  task: Task;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
};

const priorityIcons = {
  Low: <Flag className="h-4 w-4 text-green-500" />,
  Medium: <Flag className="h-4 w-4 text-yellow-500" />,
  High: <AlertTriangle className="h-4 w-4 text-red-500" />,
};

export function TaskItem({ task, onUpdateTask, onDeleteTask }: TaskItemProps) {
  const [isEditFormOpen, setEditFormOpen] = useState(false);

  const handleStatusChange = (checked: boolean) => {
    onUpdateTask({ ...task, status: checked ? 'Completed' : 'Pending' });
  };
  
  const handleEditSubmit = (editedTaskData: Omit<Task, 'id' | 'status'>) => {
    onUpdateTask({ ...task, ...editedTaskData });
    setEditFormOpen(false);
  };

  const isCompleted = task.status === 'Completed';

  return (
    <Card className={cn(
      "flex flex-col h-full transition-all duration-300 shadow-md hover:shadow-xl", 
      isCompleted ? 'bg-card/60 border-dashed' : 'bg-card'
    )}>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex-1 space-y-1.5">
          <CardTitle className={cn(
            "font-medium text-lg transition-all", 
            isCompleted && 'line-through text-muted-foreground'
          )}>
            {task.title}
          </CardTitle>
          {task.description && (
            <CardDescription className={cn(
              "transition-all text-sm",
              isCompleted && 'line-through'
            )}>
              {task.description}
            </CardDescription>
          )}
        </div>
        <div className="flex items-center space-x-2">
           <Dialog open={isEditFormOpen} onOpenChange={setEditFormOpen}>
            <AlertDialog>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">More options</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DialogTrigger asChild>
                     <DropdownMenuItem onSelect={() => setEditFormOpen(true)}>
                      <Edit className="mr-2 h-4 w-4" />
                      <span>Edit</span>
                    </DropdownMenuItem>
                  </DialogTrigger>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
                      <Trash2 className="mr-2 h-4 w-4" />
                      <span>Delete</span>
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                </DropdownMenuContent>
              </DropdownMenu>

              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your task titled "{task.title}".
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onDeleteTask(task.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Edit task</DialogTitle>
                <DialogDescription>
                  Update the details for your task below.
                </DialogDescription>
              </DialogHeader>
              <EditTaskForm task={task} onEditTask={handleEditSubmit} />
            </DialogContent>
           </Dialog>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4 flex-grow">
        {(task.priority || task.deadline) && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {task.priority && (
              <div className="flex items-center gap-2">
                {priorityIcons[task.priority]}
                <span>{task.priority} Priority</span>
              </div>
            )}
            {task.deadline && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{task.deadline}</span>
              </div>
            )}
          </div>
        )}
        {task.tags && task.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <Tags className="h-4 w-4 text-muted-foreground shrink-0" />
            {task.tags.map(tag => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center bg-muted/30 dark:bg-muted/20 py-3 px-6 mt-4">
        <div className="flex items-center space-x-2 text-sm font-medium">
          {isCompleted ? <CheckCircle className="h-5 w-5 text-green-500" /> : <Circle className="h-5 w-5 text-primary" />}
          <span>{task.status}</span>
        </div>
        <Switch
          id={`status-${task.id}`}
          checked={isCompleted}
          onCheckedChange={handleStatusChange}
          aria-label="Toggle task status"
        />
      </CardFooter>
    </Card>
  );
}
