import { useState, useMemo } from 'react';
import { toast } from "sonner@2.0.3";
import { Notification } from '../types';
import { initialNotifications } from '../constants/data';
import { createNotification } from '../utils/notifications';

export function useNotificationManagement() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [notificationsPanelOpen, setNotificationsPanelOpen] = useState(false);

  const unreadNotificationsCount = useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification = createNotification(notification);
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      )
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setNotificationsPanelOpen(false);
    toast.success("All notifications cleared");
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const handleNotificationAction = (notification: Notification, setActiveTab: (tab: string) => void) => {
    markNotificationAsRead(notification.id);
    if (notification.actionUrl) {
      setActiveTab(notification.actionUrl);
      setNotificationsPanelOpen(false);
    }
  };

  return {
    notifications,
    setNotifications,
    notificationsPanelOpen,
    setNotificationsPanelOpen,
    unreadNotificationsCount,
    addNotification,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    clearAllNotifications,
    deleteNotification,
    handleNotificationAction
  };
}