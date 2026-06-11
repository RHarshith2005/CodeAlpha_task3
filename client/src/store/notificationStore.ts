import { create } from 'zustand';
import { api } from '../services/api';
import { Notification } from '../types';

type NotificationState = {
  notifications: Notification[];
  loading: boolean;
  fetchNotifications: () => Promise<void>;
  markAllRead: () => Promise<void>;
  markRead: (id: string) => Promise<void>;
  addNotification: (notification: Notification) => void;
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  loading: false,

  fetchNotifications: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/notifications');
      set({ notifications: data, loading: false });
    } catch (error) {
      console.error('Failed to fetch notifications', error);
      set({ loading: false });
    }
  },

  markAllRead: async () => {
    // Optimistic UI update
    set((state) => ({
      notifications: state.notifications.map((item) => ({ ...item, read: true }))
    }));
    try {
      await api.patch('/notifications/read-all');
    } catch (error) {
      console.error('Failed to mark all read', error);
    }
  },

  markRead: async (id) => {
    set((state) => ({
      notifications: state.notifications.map((item) => item._id === id ? { ...item, read: true } : item)
    }));
    try {
      await api.patch(`/notifications/${id}/read`);
    } catch (error) {
      console.error('Failed to mark notification read', error);
    }
  },

  addNotification: (notification) => {
    set((state) => {
      if (state.notifications.some((n) => n._id === notification._id)) return state;
      return { notifications: [notification, ...state.notifications] };
    });
  }
}));
