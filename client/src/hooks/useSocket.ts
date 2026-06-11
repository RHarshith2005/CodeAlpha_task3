import { useEffect } from 'react';
import { socket } from '../lib/socket';
import { useAuthStore } from '../store/authStore';
import { useBoardStore } from '../store/boardStore';

export function useSocket(projectId?: string) {
  const user = useAuthStore((state) => state.user);
  const { handleSocketTaskCreated, handleSocketTaskUpdated, handleSocketTaskDeleted } = useBoardStore();

  useEffect(() => {
    if (!user || !projectId) return;

    socket.connect();
    socket.emit('board:join', { projectId, userId: user._id, name: user.name });

    socket.on('task:created', ({ task }) => {
      handleSocketTaskCreated(task);
    });

    socket.on('task:updated', ({ task }) => {
      handleSocketTaskUpdated(task);
    });

    socket.on('task:moved', (payload) => {
      handleSocketTaskUpdated({ _id: payload.taskId, columnId: payload.toColumn, order: payload.newOrder } as any);
    });

    socket.on('task:deleted', ({ taskId }) => {
      handleSocketTaskDeleted(taskId);
    });

    return () => {
      socket.emit('board:leave', { projectId, userId: user._id });
      socket.off('task:created');
      socket.off('task:updated');
      socket.off('task:moved');
      socket.off('task:deleted');
      socket.disconnect();
    };
  }, [projectId, user, handleSocketTaskCreated, handleSocketTaskUpdated, handleSocketTaskDeleted]);

  return socket;
}
