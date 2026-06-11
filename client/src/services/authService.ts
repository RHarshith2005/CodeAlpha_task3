import { api } from './api';
import { AuthResponse, User } from '../types';

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then(r => r.data),

  register: (name: string, email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { name, email, password }).then(r => r.data),

  guestLogin: () =>
    api.post<AuthResponse>('/auth/guest').then(r => r.data),

  me: () =>
    api.get<User>('/auth/me').then(r => r.data),

  refresh: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }).then(r => r.data),
};
