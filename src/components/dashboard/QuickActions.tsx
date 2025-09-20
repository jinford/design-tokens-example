import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common';
import * as Icons from 'lucide-react';

const { Plus, FileText, Download, Mail, Calendar, Settings2 } = Icons;

export const QuickActions: React.FC = () => {
  const actions = [
    { icon: Plus, label: '新規作成', variant: 'default' as const },
    { icon: FileText, label: 'レポート作成', variant: 'secondary' as const },
    { icon: Download, label: 'エクスポート', variant: 'secondary' as const },
    { icon: Mail, label: 'メール送信', variant: 'secondary' as const },
    { icon: Calendar, label: 'イベント', variant: 'outline' as const },
    { icon: Settings2, label: '設定', variant: 'ghost' as const },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>クイックアクション</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              className="justify-start"
              size="sm"
            >
              <action.icon className="h-4 w-4 mr-2" />
              {action.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};