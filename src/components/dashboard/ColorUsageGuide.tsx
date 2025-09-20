import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/common/Card';

const usageExamples = [
  {
    category: 'Neutral（中立：土台）',
    description: 'UIの基盤となる色。階層構造を作る',
    items: [
      {
        name: 'テキスト',
        usage: [
          { token: 'font-default', description: '本文、見出し、主要なアイコン' },
          { token: 'font-muted', description: '補助説明、プレースホルダー、キャプション' },
          { token: 'font-disabled', description: '無効化された要素、利用不可のオプション' },
        ]
      },
      {
        name: '背景',
        usage: [
          { token: 'surface-default', description: 'ページ全体の背景' },
          { token: 'surface-raised', description: 'カード、モーダル、パネルの背景' },
          { token: 'surface-overlay', description: 'ホバー状態、偶数行、区切り帯' },
        ]
      },
      {
        name: '罫線',
        usage: [
          { token: 'border-subtle', description: '最小限の区切り、リストの区切り' },
          { token: 'border', description: '一般的な枠線、テーブル罫線' },
          { token: 'border-strong', description: 'セクション区切り、カードの外枠' },
        ]
      }
    ]
  },
  {
    category: 'Primary & Secondary',
    description: 'ブランドを表現し、操作を促す色',
    items: [
      {
        name: 'Primary（主要アクション）',
        usage: [
          { token: 'primary / primary-foreground', description: '主要ボタン、重要なCTA' },
          { token: 'primary-subtle / primary-subtle-foreground', description: 'アイコンボタン、選択状態、軽いアクセント' },
        ]
      },
      {
        name: 'Secondary（補助アクション）',
        usage: [
          { token: 'secondary / secondary-foreground', description: '二次ボタン、代替アクション' },
          { token: 'secondary-subtle / secondary-subtle-foreground', description: 'タグ、バッジ、補助的な強調' },
        ]
      }
    ]
  },
  {
    category: 'Semantic（状態）',
    description: 'ユーザーに状態や結果を伝える色',
    items: [
      {
        name: 'Success（成功）',
        usage: [
          { token: 'success', description: '成功メッセージのテキストとアイコン' },
          { token: 'success-subtle-bg/fg', description: '成功通知、完了バッジ' },
          { token: 'success-solid-bg/fg', description: '確定ボタン、保存ボタン' },
        ]
      },
      {
        name: 'Warning（警告）',
        usage: [
          { token: 'warning', description: '注意メッセージのテキストとアイコン' },
          { token: 'warning-subtle-bg/fg', description: '警告通知、注意バッジ' },
          { token: 'warning-solid-bg/fg', description: '注意が必要なアクション（黒文字推奨）' },
        ]
      },
      {
        name: 'Error（エラー）',
        usage: [
          { token: 'error', description: 'エラーメッセージのテキストとアイコン' },
          { token: 'error-subtle-bg/fg', description: 'エラー通知、検証エラー' },
          { token: 'error-solid-bg/fg', description: '削除ボタン、破壊的アクション' },
        ]
      },
      {
        name: 'Info（情報）',
        usage: [
          { token: 'info', description: '情報メッセージのテキストとアイコン' },
          { token: 'info-subtle-bg/fg', description: '情報通知、ヒントバッジ' },
          { token: 'info-solid-bg/fg', description: '詳細を見るボタン、情報アクション' },
        ]
      }
    ]
  },
  {
    category: 'UI要素',
    description: 'フォーム要素やフォーカス状態',
    items: [
      {
        name: 'インプット',
        usage: [
          { token: 'input-bg', description: 'テキストフィールドの背景' },
          { token: 'input-border', description: '通常時のボーダー' },
          { token: 'input-focus-border', description: 'フォーカス時のボーダー' },
        ]
      },
      {
        name: 'フォーカス',
        usage: [
          { token: 'ring', description: 'フォーカスリング、アウトライン' },
        ]
      }
    ]
  }
];

export const ColorUsageGuide: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>カラー使用ガイド</CardTitle>
        <CardDescription>
          新しいデザイントークン構造に基づく色の使い方
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {usageExamples.map((category) => (
            <div key={category.category}>
              <h3 className="text-lg font-semibold mb-2">{category.category}</h3>
              <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
              
              <div className="space-y-4">
                {category.items.map((item) => (
                  <div key={item.name} className="border-l-2 border-border pl-4">
                    <h4 className="font-medium mb-2">{item.name}</h4>
                    <div className="space-y-2">
                      {item.usage.map((use, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <code className="text-xs bg-muted px-2 py-1 rounded whitespace-nowrap">
                            {use.token}
                          </code>
                          <span className="text-sm text-muted-foreground">
                            {use.description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-4 bg-muted rounded-lg">
          <h4 className="font-medium mb-2">使用原則</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Neutral系は階層構造を明確にするために使用</li>
            <li>• Primary/Secondaryは主要な操作や選択状態に使用</li>
            <li>• Semantic系は状態やフィードバックを伝えるために使用</li>
            <li>• Solidバリアントは主張が必要な時、Subtleは控えめに示したい時に使用</li>
            <li>• Warningのテキストは視認性を考慮し、背景に応じて黒系を推奨</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};