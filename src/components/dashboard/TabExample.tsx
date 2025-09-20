import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Button } from '@/components/common';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

const tabs: Tab[] = [
  {
    id: 'overview',
    label: '概要',
    content: (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          ここは概要タブです。プロジェクトの全体的な情報を表示します。
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-semibold">プロジェクト数</h4>
            <p className="text-2xl font-bold">12</p>
          </div>
          <div className="p-4 bg-muted rounded-lg">
            <h4 className="font-semibold">アクティブタスク</h4>
            <p className="text-2xl font-bold">28</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'analytics',
    label: '分析',
    content: (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          詳細な分析データとレポートを表示します。
        </p>
        <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
          <span className="text-muted-foreground">グラフエリア</span>
        </div>
      </div>
    ),
  },
  {
    id: 'reports',
    label: 'レポート',
    content: (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          生成されたレポートの一覧です。
        </p>
        <div className="space-y-2">
          <div className="p-3 border rounded-lg hover:bg-secondary/10 transition-colors">
            <p className="font-medium">月次売上レポート</p>
            <p className="text-xs text-muted-foreground">2024年1月</p>
          </div>
          <div className="p-3 border rounded-lg hover:bg-secondary/10 transition-colors">
            <p className="font-medium">ユーザー分析レポート</p>
            <p className="text-xs text-muted-foreground">Q4 2023</p>
          </div>
        </div>
      </div>
    ),
  },
];

export const TabExample: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <Card>
      <CardHeader>
        <CardTitle>タブナビゲーション</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* タブヘッダー */}
          <div className="flex space-x-2 border-b">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 -mb-[2px] ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          {/* タブコンテンツ */}
          <div className="pt-4">
            {tabs.find(tab => tab.id === activeTab)?.content}
          </div>

          {/* セカンダリーボタンのサンプル */}
          <div className="flex gap-2 pt-4 border-t">
            <Button variant="secondary" size="sm">
              前へ
            </Button>
            <Button variant="secondary" size="sm">
              次へ
            </Button>
            <Button variant="secondary" size="sm" className="ml-auto">
              エクスポート
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};