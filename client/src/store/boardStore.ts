import { create } from 'zustand';
import { Column, Task, Project } from '../types';
import { projectService } from '../services/projectService';
import { taskService } from '../services/taskService';
import { useAuthStore } from './authStore';
import { socket } from '../lib/socket';

interface BoardState {
  columns: Column[];
  projects: Project[];
  currentProject: Project | null;
  tasks: Task[];
  loading: boolean;
  selectedTask: Task | null;

  setSelectedTask: (task: Task | null) => void;
  fetchProjects: () => Promise<void>;
  fetchProject: (id: string) => Promise<void>;
  createProject: (name: string, description: string, color: string) => Promise<Project>;
  fetchTasks: (projectId: string) => Promise<void>;
  createTask: (payload: Partial<Task>) => Promise<Task>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  moveTask: (taskId: string, columnId: string, order: number) => Promise<void>;
  completeTask: (taskId: string) => Promise<number>;
  deleteTask: (taskId: string) => Promise<void>;
  
  // Real-time socket sync
  setTasks: (tasks: Task[]) => void;
  handleSocketTaskCreated: (task: Task) => void;
  handleSocketTaskUpdated: (task: Task) => void;
  handleSocketTaskDeleted: (taskId: string) => void;
}

const defaultColumns: Column[] = [
  { id: 'todo', title: 'To Do', order: 0 },
  { id: 'progress', title: 'In Progress', order: 1 },
  { id: 'review', title: 'In Review', order: 2 },
  { id: 'done', title: 'Done', order: 3 }
];

export const useBoardStore = create<BoardState>((set, get) => ({
  columns: defaultColumns,
  projects: [],
  currentProject: null,
  tasks: [],
  loading: false,
  selectedTask: null,

  setSelectedTask: (task) => set({ selectedTask: task }),

  fetchProjects: async () => {
    set({ loading: true });
    try {
      const { data } = await projectService.list();
      set({ projects: data, loading: false });
    } catch (error) {
      console.error('Failed to fetch projects', error);
      set({ loading: false });
    }
  },

  fetchProject: async (id) => {
    set({ loading: true });
    try {
      const { data } = await projectService.get(id);
      set({ currentProject: data, columns: data.columns || defaultColumns, loading: false });
    } catch (error) {
      console.error('Failed to fetch project', error);
      set({ loading: false });
    }
  },

  createProject: async (name, description, color) => {
    try {
      const { data } = await projectService.create({ name, description, color });
      set((state) => ({ projects: [...state.projects, data] }));
      return data;
    } catch (error) {
      console.error('Failed to create project', error);
      throw error;
    }
  },

  fetchTasks: async (projectId) => {
    set({ loading: true });
    try {
      const { data } = await taskService.list(projectId);
      set({ tasks: data, loading: false });
    } catch (error) {
      console.error('Failed to fetch tasks', error);
      set({ loading: false });
    }
  },

  createTask: async (payload) => {
    try {
      const { data } = await taskService.create(payload);
      set((state) => ({ tasks: [...state.tasks, data] }));
      return data;
    } catch (error) {
      console.error('Failed to create task', error);
      throw error;
    }
  },

  updateTask: async (taskId, updates) => {
    // Optimistic UI update
    set((state) => {
      const updatedTasks = state.tasks.map((t) => t._id === taskId ? { ...t, ...updates } : t);
      const updatedSelected = state.selectedTask && state.selectedTask._id === taskId
        ? { ...state.selectedTask, ...updates }
        : state.selectedTask;
      return { tasks: updatedTasks, selectedTask: updatedSelected };
    });

    try {
      await taskService.update(taskId, updates);
    } catch (error) {
      console.error('Failed to update task', error);
      // Revert could be implemented here if needed, but for vibe-coding we keep it simple
    }
  },

  moveTask: async (taskId, columnId, order) => {
    const state = get();
    const currentTasks = [...state.tasks];
    const project = state.currentProject;

    // Optimistic UI update
    const updatedTasks = currentTasks.map((t) => {
      if (t._id === taskId) {
        return { ...t, columnId, order };
      }
      return t;
    });

    set({ tasks: updatedTasks });

    try {
      await taskService.update(taskId, { columnId, order });
      if (project) {
        socket.emit('task:move', { taskId, fromColumn: '', toColumn: columnId, projectId: project._id, newOrder: order });
      }
    } catch (error) {
      console.error('Failed to move task', error);
      set({ tasks: currentTasks }); // Rollback
    }
  },

  completeTask: async (taskId) => {
    try {
      const { data } = await taskService.complete(taskId);
      // Update locally
      set((state) => ({
        tasks: state.tasks.map((t) => t._id === taskId ? data.task : t),
        selectedTask: state.selectedTask?._id === taskId ? data.task : state.selectedTask
      }));
      // Award XP in authStore
      useAuthStore.getState().updateUserXp(data.xp);
      return data.xp;
    } catch (error) {
      console.error('Failed to complete task', error);
      throw error;
    }
  },

  deleteTask: async (taskId) => {
    // Optimistic UI update
    set((state) => ({
      tasks: state.tasks.filter((t) => t._id !== taskId),
      selectedTask: state.selectedTask?._id === taskId ? null : state.selectedTask
    }));
    try {
      await taskService.delete(taskId);
    } catch (error) {
      console.error('Failed to delete task', error);
      // Rollback is omitted for simplicity, but could re-fetch tasks
    }
  },

  setTasks: (tasks) => set({ tasks }),
  
  handleSocketTaskCreated: (task) => {
    set((state) => {
      if (state.tasks.some((t) => t._id === task._id)) return state;
      return { tasks: [...state.tasks, task] };
    });
  },

  handleSocketTaskUpdated: (task) => {
    set((state) => ({
      tasks: state.tasks.map((t) => t._id === task._id ? task : t),
      selectedTask: state.selectedTask?._id === task._id ? task : state.selectedTask
    }));
  },

  handleSocketTaskDeleted: (taskId) => {
    set((state) => ({
      tasks: state.tasks.filter((t) => t._id !== taskId),
      selectedTask: state.selectedTask?._id === taskId ? null : state.selectedTask
    }));
  }
}));
