export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export type TaskFilter = 'all' | 'pending' | 'completed';
export type TaskSortBy = 'createdAt-desc' | 'createdAt-asc' | 'priority-desc' | 'priority-asc';

export interface TaskStats {
  total: number;
  pending: number;
  completed: number;
}
