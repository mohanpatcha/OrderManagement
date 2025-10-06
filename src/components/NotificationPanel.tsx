import React from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Bell, X } from "lucide-react";
import { Notification } from '../types';
import { getNotificationIcon, getNotificationBgColor, formatNotificationTime } from '../utils/notifications';

interface NotificationPanelProps {
  notifications: Notification[];
  notificationsPanelOpen: boolean;
  setNotificationsPanelOpen: (open: boolean) => void;
  unreadNotificationsCount: number;
  markAllNotificationsAsRead: () => void;
  clearAllNotifications: () => void;
  handleNotificationAction: (notification: Notification) => void;
  deleteNotification: (notificationId: string) => void;
}

export function NotificationPanel({
  notifications,
  notificationsPanelOpen,
  setNotificationsPanelOpen,
  unreadNotificationsCount,
  markAllNotificationsAsRead,
  clearAllNotifications,
  handleNotificationAction,
  deleteNotification
}: NotificationPanelProps) {
  return (
    <Popover open={notificationsPanelOpen} onOpenChange={setNotificationsPanelOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="w-5 h-5" />
          {unreadNotificationsCount > 0 && (
            <Badge className="absolute -top-1 -right-1 px-1 min-w-[1.2rem] h-5">
              {unreadNotificationsCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-96 p-0 max-h-[calc(100vh-120px)] flex flex-col" 
        align="end" 
        sideOffset={8}
        avoidCollisions={true}
        collisionPadding={20}
      >
        <div className="bg-[#64B230] text-white p-4 flex-shrink-0 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-medium text-white">Notifications</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={markAllNotificationsAsRead} className="text-xs text-white hover:text-gray-200 hover:bg-white/10">
                Mark All Read
              </Button>
              <Button variant="ghost" size="sm" onClick={clearAllNotifications} className="text-xs text-white hover:text-gray-200 hover:bg-white/10">
                Clear All
              </Button>
            </div>
          </div>
        </div>
        <ScrollArea className="flex-1 max-h-[calc(100vh-200px)]">
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-gray-500 text-sm">
              No notifications
            </div>
          ) : (
            <div className="p-2">
              {notifications.map((notification) => {
                const IconComponent = getNotificationIcon(notification.type);
                return (
                  <div
                    key={notification.id}
                    className={`p-3 mb-2 rounded-lg border cursor-pointer transition-colors hover:bg-gray-50 ${
                      !notification.read ? 'bg-blue-50 border-blue-200' : getNotificationBgColor(notification.type)
                    }`}
                    onClick={() => handleNotificationAction(notification)}
                  >
                    <div className="flex items-start gap-3">
                      <IconComponent className="w-4 h-4 text-gray-600" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm ${!notification.read ? 'font-semibold' : 'font-medium'} truncate`}>
                            {notification.title}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-4 h-4 p-0 flex-shrink-0 ml-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{formatNotificationTime(notification.timestamp)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}