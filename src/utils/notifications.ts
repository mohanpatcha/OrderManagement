import { CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react";
import { Notification } from "../types";

export const getNotificationIcon = (type: Notification['type']) => {
  switch (type) {
    case 'success': return CheckCircle;
    case 'error': return XCircle; 
    case 'warning': return AlertTriangle;
    default: return Info;
  }
};

export const getNotificationBgColor = (type: Notification['type']) => {
  switch (type) {
    case 'success': return 'bg-green-50 border-green-200';
    case 'error': return 'bg-red-50 border-red-200';
    case 'warning': return 'bg-yellow-50 border-yellow-200';
    default: return 'bg-blue-50 border-blue-200';
  }
};

export const formatNotificationTime = (timestamp: string) => {
  const now = new Date();
  const time = new Date(timestamp);
  const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
};

export const createNotification = (notification: Omit<Notification, 'id' | 'timestamp'>): Notification => {
  return {
    ...notification,
    id: `notif-${Date.now()}`,
    timestamp: new Date().toISOString()
  };
};