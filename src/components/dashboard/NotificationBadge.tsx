import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common';
import * as Icons from 'lucide-react';

const { Bell, MessageSquare, AlertTriangle, CheckCircle } = Icons;

interface Notification {
  id: number;
  type: 'info' | 'success' | 'warning' | 'message';
  title: string;
  message: string;
  unread: boolean;
  time: string;
}

const notifications: Notification[] = [
  {
    id: 1,
    type: 'message',
    title: '新しいメッセージ',
    message: '山田さんから新しいメッセージが届いています',
    unread: true,
    time: '2分前',
  },
  {
    id: 2,
    type: 'success',
    title: 'タスク完了',
    message: 'データのバックアップが完了しました',
    unread: true,
    time: '10分前',
  },
  {
    id: 3,
    type: 'warning',
    title: 'ストレージ警告',
    message: 'ディスク使用量が85%を超えました',
    unread: false,
    time: '1時間前',
  },
  {
    id: 4,
    type: 'info',
    title: 'システムアップデート',
    message: '新しいバージョンが利用可能です',
    unread: false,
    time: '3時間前',
  },
];

export const NotificationBadge: React.FC = () => {
  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'message':
        return MessageSquare;
      case 'success':
        return CheckCircle;
      case 'warning':
        return AlertTriangle;
      default:
        return Bell;
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">通知</CardTitle>
          {unreadCount > 0 && (
            <span className="px-2 py-1 text-xs font-semibold bg-secondary text-secondary-foreground rounded-full">
              {unreadCount}件の未読
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.map((notification) => {
          const Icon = getIcon(notification.type);
          return (
            <div
              key={notification.id}
              className={`flex items-start gap-3 p-3 rounded-lg transition-colors ${
                notification.unread ? 'bg-secondary/20' : 'hover:bg-secondary/10'
              }`}
            >
              <div className={`p-2 rounded-lg ${
                notification.unread ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className={`text-sm ${notification.unread ? 'font-semibold' : 'font-medium'}`}>
                    {notification.title}
                  </p>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </div>
                <p className="text-sm text-muted-foreground">{notification.message}</p>
              </div>
            </div>
          );
        })}
        <div className="pt-2">
          <Button variant="secondary" className="w-full">
            すべての通知を表示
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};