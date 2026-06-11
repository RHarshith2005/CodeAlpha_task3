import { Bell, Search } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { useNotificationStore } from '../../store/notificationStore';
import Avatar from '../ui/Avatar';
import NotificationPanel from '../notifications/NotificationPanel';

export default function Topbar({ title }: { title?: string }) {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const notifications = useNotificationStore((state) => state.notifications);
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <header className="topbar">
      <div>
        <div className="topbar-eyebrow">Workspace</div>
        <h1>{title ?? 'Dashboard'}</h1>
      </div>
      <label className="search">
        <Search size={18} />
        <input placeholder="Search tasks, projects, people" />
      </label>
      <div className="top-actions">
        <button className="icon-button" onClick={() => setOpen((value) => !value)} aria-label="Notifications">
          <Bell size={19} />
          {unread > 0 && <span className="bell-badge">{unread}</span>}
        </button>
        <Avatar label={user ? user.name.slice(0, 2).toUpperCase() : 'GB'} />
      </div>
      {open && <NotificationPanel />}
    </header>
  );
}
