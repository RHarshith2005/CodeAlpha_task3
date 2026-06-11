import { Server, Socket } from 'socket.io';

export function registerSocketHandlers(io: Server) {
  io.on('connection', (socket: Socket) => {
    socket.on('board:join', ({ projectId, userId, name }) => {
      socket.join(projectId);
      socket.to(projectId).emit('user:joined', { userId, name, projectId });
    });

    socket.on('board:leave', ({ projectId, userId }) => {
      socket.leave(projectId);
      socket.to(projectId).emit('user:left', { userId, projectId });
    });

    socket.on('task:move', (payload) => {
      io.to(payload.projectId).emit('task:moved', payload);
    });

    socket.on('disconnect', () => {
      // Socket rooms are auto-cleaned on disconnect
      console.log('Client disconnected:', socket.id);
    });
  });
}
