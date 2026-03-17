import { useEffect, useState } from 'react';
import { useWebSocket } from './useWebSocket';

interface Notification {
  id: string;
  title: string;
  message: string;
  type?: string;
  timestamp: string;
  read?: boolean;
}

export function useNotifications(userId?: string) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const { isConnected, on, off } = useWebSocket({
    url: process.env.NEXT_PUBLIC_NOTIFICATION_SERVICE_URL || 'http://localhost:4070',
    userId,
    autoConnect: !!userId
  });

  useEffect(() => {
    if (!isConnected) return;

    const handleNotification = (notification: Notification) => {
      setNotifications(prev => [notification, ...prev]);
      setUnreadCount(prev => prev + 1);

      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(notification.title, {
          body: notification.message,
          icon: '/favicon.ico'
        });
      }
    };

    on('new_notification', handleNotification);

    return () => {
      off('new_notification', handleNotification);
    };
  }, [isConnected, on, off]);

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const requestPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    requestPermission,
    isConnected
  };
}
