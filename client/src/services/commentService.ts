import { api } from './api';

export const commentService = {
  list: (taskId: string) => api.get(`/comments?taskId=${taskId}`),
  create: (payload: unknown) => api.post('/comments', payload)
};
