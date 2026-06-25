import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, TaskPriority } from '../types';

interface TaskState {
  tasks: Task[];
  _hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  addTask: (title: string, description: string | undefined, priority: TaskPriority) => void;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      _hasHydrated: false,
      setHasHydrated: (value) => set({ _hasHydrated: value }),
      addTask: (title, description, priority) =>
        set((state) => {
          const now = new Date().toISOString();
          const newTask: Task = {
            id: Math.random().toString(36).substring(2, 9),
            title,
            description,
            priority,
            status: 'pending',
            createdAt: now,
            updatedAt: now,
          };
          return { tasks: [newTask, ...state.tasks] };
        }),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date().toISOString() }
              : task
          ),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      toggleTaskStatus: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: task.status === 'pending' ? 'completed' : 'pending',
                  updatedAt: new Date().toISOString(),
                }
              : task
          ),
        })),
    }),
    {
      name: 'task-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
