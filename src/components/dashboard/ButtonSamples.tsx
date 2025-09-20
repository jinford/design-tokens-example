import React from 'react';
import { Button } from '@/components/common';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/common/Card';

export const ButtonSamples: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ボタンサンプル</CardTitle>
        <CardDescription>
          各種ボタンバリアントのサンプルです。プライマリーカラーやセカンダリーカラーの確認ができます
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* サイズバリエーション */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium">サイズ</h3>
          <div className="flex items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14"/>
              </svg>
            </Button>
          </div>
        </div>

        {/* カラーバリエーション */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium">カラーバリエーション</h3>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Primary (Default)</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        {/* 状態 */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium">状態</h3>
          <div className="flex items-center gap-4">
            <Button>通常</Button>
            <Button disabled>無効</Button>
          </div>
        </div>

        {/* アイコン付き */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium">アイコン付き</h3>
          <div className="flex flex-wrap gap-4">
            <Button>
              <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              次へ
            </Button>
            <Button variant="secondary">
              <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              戻る
            </Button>
            <Button variant="destructive">
              <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/>
              </svg>
              削除
            </Button>
          </div>
        </div>

        {/* 実用例 */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium">実用例</h3>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">保存</Button>
            <Button variant="secondary">キャンセル</Button>
            <Button variant="outline">
              <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              ダウンロード
            </Button>
            <Button variant="ghost">
              <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="M21 21l-4.35-4.35"/>
              </svg>
              検索
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};