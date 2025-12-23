import type { Task } from './types';

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design the new logo',
    description: 'Create a modern and minimalist logo for the TaskZenith app.',
    status: 'Pending',
    priority: 'High',
    tags: ['design', 'branding'],
  },
  {
    id: '2',
    title: 'Develop the landing page',
    description: 'Code the main landing page using Next.js and Tailwind CSS.',
    status: 'Pending',
    priority: 'High',
    deadline: '2024-09-15',
  },
  {
    id: '3',
    title: 'Implement API endpoints',
    description: 'Set up mock API for tasks (CRUD operations).',
    status: 'Completed',
  },
  {
    id: '4',
    title: 'Write user documentation',
    description: 'Draft the initial user guide and FAQs.',
    status: 'Pending',
    priority: 'Medium',
    tags: ['documentation', 'writing'],
  },
  {
    id: '5',
    title: 'Test on mobile devices',
    status: 'Completed',
    description: 'Ensure the application is fully responsive and functional on iOS and Android.',
  },
  {
    id: '6',
    title: 'Buy groceries for the week',
    status: 'Pending',
    priority: 'Low',
    tags: ['personal', 'chores'],
  },
];
