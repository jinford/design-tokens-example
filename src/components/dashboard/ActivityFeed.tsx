import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import * as Icons from 'lucide-react';

const { User, Package, ShoppingCart, Settings, AlertCircle } = Icons;

interface ActivityItem {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  time: string;
  type: 'success' | 'warning' | 'info' | 'error';
}

const activities: ActivityItem[] = [
  {
    id: 1,
    icon: User,
    title: '新規ユーザー登録',
    description: '田中太郎さんが新規登録しました',
    time: '5分前',
    type: 'success',
  },
  {
    id: 2,
    icon: ShoppingCart,
    title: '新規注文',
    description: '注文ID #12345 が作成されました',
    time: '10分前',
    type: 'info',
  },
  {
    id: 3,
    icon: Package,
    title: '在庫警告',
    description: 'ワイヤレスマウスの在庫が不足しています',
    time: '30分前',
    type: 'warning',
  },
  {
    id: 4,
    icon: Settings,
    title: 'システム更新',
    description: 'システムが正常に更新されました',
    time: '1時間前',
    type: 'success',
  },
  {
    id: 5,
    icon: AlertCircle,
    title: '決済エラー',
    description: '注文ID #12340 の決済に失敗しました',
    time: '2時間前',
    type: 'error',
  },
];

export const ActivityFeed: React.FC = () => {
  const getTypeStyles = (type: ActivityItem['type']) => {
    switch (type) {
      case 'success':
        return 'text-success-subtle-fg bg-success-subtle-bg';
      case 'warning':
        return 'text-warning-subtle-fg bg-warning-subtle-bg';
      case 'error':
        return 'text-error-subtle-fg bg-error-subtle-bg';
      default:
        return 'text-info-subtle-fg bg-info-subtle-bg';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>アクティビティ</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex gap-4">
              <div className={`p-2 rounded-lg ${getTypeStyles(activity.type)}`}>
                <activity.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};