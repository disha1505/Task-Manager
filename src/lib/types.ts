export type Task = {
  id: string;
  title: string;
  description?: string;
  status: 'Pending' | 'Completed';
  tags?: string[];
  deadline?: string;
  priority?: 'Low' | 'Medium' | 'High';
};

export type TaskFilter = 'all' | 'pending' | 'completed';
