import { io } from 'socket.io-client';

const URL = import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:5000';

export const socket = io(URL, {
  autoConnect: false,
  auth: {
    token: localStorage.getItem('accessToken') || ''
  }
});

export function connectSocket() {
  socket.auth = { token: localStorage.getItem('accessToken') || '' };
  if (!socket.connected) {
    socket.connect();
  }
}

export function disconnectSocket() {
  if (socket.connected) {
    socket.disconnect();
  }
}
