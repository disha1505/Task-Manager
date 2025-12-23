"use client";

import React from 'react';
import type { TaskFilter } from '@/lib/types';
import { Zap, Search } from 'lucide-react';
import { ThemeToggle } from '@/components/task-zenith/theme-toggle';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

type AppHeaderProps = {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
};

export function AppHeader({
  filter,
  onFilterChange,
  searchTerm,
  onSearchChange,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center space-x-4 px-4 sm:justify-between sm:space-x-0">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <Zap className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-headline text-2xl font-bold hidden md:block">Task Manager</h1>
        </div>
        
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tasks..."
                className="pl-10 w-full md:w-64"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>
          <div className="hidden md:flex">
            <Tabs value={filter} onValueChange={(value) => onFilterChange(value as TaskFilter)}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <ThemeToggle />
        </div>
      </div>
      <div className="container mx-auto px-4 pb-2 md:hidden">
        <Tabs value={filter} onValueChange={(value) => onFilterChange(value as TaskFilter)} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </header>
  );
}
