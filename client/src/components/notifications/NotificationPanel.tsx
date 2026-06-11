import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useNotificationStore } from '../../store/notificationStore';

export default function NotificationPanel() {
  const { notifications, markAllRead, markRead, fetchNotifications } = useNotificationStore();

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <motion.div className="notification-panel glass" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="panel-head">
        <strong>Notifications</strong>
        <button onClick={markAllRead}>Mark all read</button>
      </div>
      <div className="notification-list" style={{ maxHeight: '240px', overflowY: 'auto' }}>
        {notifications.length === 0 ? (
          <p style={{ padding: '12px', fontSize: '13px', color: 'var(--text-muted)', textAlign: 'center' }}>
            No notifications.
          </p>
        ) : (
          notifications.map((item) => (
            <div 
              className={`notification-item ${item.read ? '' : 'unread'}`} 
              key={item._id}
              onClick={() => !item.read && markRead(item._id)}
              style={{ cursor: 'pointer' }}
            >
              {item.text}
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
