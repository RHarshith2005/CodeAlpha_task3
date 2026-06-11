import { api } from './api';

export const taskService = {
  list: (projectId: string) => api.get(`/tasks?projectId=${projectId}`),
  create: (payload: unknown) => api.post('/tasks', payload),
  update: (id: string, payload: unknown) => api.patch(`/tasks/${id}`, payload),
  complete: (id: string) => api.patch(`/tasks/${id}/complete`),
  delete: (id: string) => api.delete(`/tasks/${id}`)
};
