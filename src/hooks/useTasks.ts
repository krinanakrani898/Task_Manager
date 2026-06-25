import { useMemo, useState } from 'react';
import { useTaskStore } from '../store/taskStore';
import { TaskFilter, TaskSortBy, TaskStats } from '../types';

export const useTasks = () => {
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const toggleTaskStatus = useTaskStore((state) => state.toggleTaskStatus);

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [sortBy, setSortBy] = useState<TaskSortBy>('createdAt-desc');

  const stats: TaskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = total - completed;
    return { total, pending, completed };
  }, [tasks]);

  const filteredAndSortedTasks = useMemo(() => {
    // 1. Filter tasks
    let result = tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description &&
          task.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        filter === 'all' ||
        (filter === 'pending' && task.status === 'pending') ||
        (filter === 'completed' && task.status === 'completed');

      return !!(matchesSearch && matchesStatus);
    });

    // 2. Sort tasks
    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      const priorityWeight = { high: 3, medium: 2, low: 1 };

      switch (sortBy) {
        case 'createdAt-asc':
          return dateA - dateB;
        case 'createdAt-desc':
          return dateB - dateA;
        case 'priority-asc':
          return priorityWeight[a.priority] - priorityWeight[b.priority];
        case 'priority-desc':
          return priorityWeight[b.priority] - priorityWeight[a.priority];
        default:
          return 0;
      }
    });

    return result;
  }, [tasks, searchQuery, filter, sortBy]);

  return {
    tasks: filteredAndSortedTasks,
    allTasksRaw: tasks,
    stats,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
  };
};
