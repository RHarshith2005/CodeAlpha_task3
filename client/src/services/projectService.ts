import { api } from './api';

export const projectService = {
  list: () => api.get('/projects'),
  get: (id: string) => api.get(`/projects/${id}`),
  create: (payload: unknown) => api.post('/projects', payload)
};
