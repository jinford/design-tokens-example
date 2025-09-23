/**
 * ダッシュボードメインコンポーネント
 */

import React from 'react';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { Card } from '@/components/common/Card';
import {
  Send,
  Eye,
  MousePointer,
  Target,
  TrendingUp,
  TrendingDown,
  UserPlus,
  CheckCircle,
  Clock,
  Calendar,
  ChevronRight,
} from 'lucide-react';

// KPIメトリクスデータ
const campaignMetrics = [
  {
    id: 'sent',
    label: '配信数',
    value: 48250,
    change: 12.5,
    icon: Send,
  },
  {
    id: 'opens',
    label: '開封率',
    value: 32.8,
    change: 2.3,
    icon: Eye,
    suffix: '%',
  },
  {
    id: 'clicks',
    label: 'クリック率',
    value: 8.4,
    change: -0.5,
    icon: MousePointer,
    suffix: '%',
  },
  {
    id: 'conversions',
    label: 'CVR',
    value: 4.2,
    change: 1.8,
    icon: Target,
    suffix: '%',
  },
];

// リード統計データ
const leadStats = {
  total: 15847,
  new: 1253,
  qualified: 4829,
  nurturing: 8941,
  hot: 1024,
};

// 最近のアクティビティ
const recentActivities = [
  { id: 1, title: 'キャンペーン配信完了', description: '「新製品案内」が正常に配信されました', status: 'success', icon: CheckCircle, time: '2分前' },
  { id: 2, title: '新規リード獲得', description: '田中太郎さんが資料ダウンロード', status: 'info', icon: UserPlus, time: '15分前' },
  { id: 3, title: 'フォーム送信エラー', description: '「お問い合わせ」フォームでエラーが発生', status: 'error', icon: Clock, time: '1時間前' },
  { id: 4, title: 'A/Bテスト開始', description: '件名テストが開始されました', status: 'info', icon: Calendar, time: '3時間前' },
];

const activeCampaigns = [
  {
    id: 1,
    name: '新製品リリース告知',
    type: 'email',
    status: 'active',
    openRate: 28.4,
    clickRate: 8.2,
    conversionRate: 3.1,
    scheduledDate: '2024年1月15日',
    tags: ['新製品', 'メール'],
  },
  {
    id: 2,
    name: 'ウェビナー参加者募集',
    type: 'email',
    status: 'scheduled',
    openRate: 0,
    clickRate: 0,
    conversionRate: 0,
    scheduledDate: '2024年1月20日',
    tags: ['ウェビナー', '募集'],
  },
  {
    id: 3,
    name: 'アップセルキャンペーン',
    type: 'sms',
    status: 'paused',
    openRate: 45.2,
    clickRate: 12.8,
    conversionRate: 5.4,
    scheduledDate: '2024年1月12日',
    tags: ['アップセル', 'SMS'],
  },
];

function formatNumber(num: number): string {
  return num.toLocaleString();
}

export const Dashboard: React.FC = () => {
  return (
    <>
      {/* KPIメトリクス */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {campaignMetrics.map((metric) => {
          const Icon = metric.icon;
          const isPositive = metric.change > 0;
          const TrendIcon = isPositive ? TrendingUp : TrendingDown;
          
          return (
            <Card key={metric.id} className={tokens.structure.spacing.card}>
              <div className="flex items-center justify-between mb-3">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", tokens.structure.container.highlight)}>
                  <Icon className={cn("w-5 h-5", tokens.content.icon.primary)} />
                </div>
                <span className={cn(
                  "flex items-center text-xs font-medium",
                  isPositive ? tokens.visualization.metric.positive.text : tokens.visualization.metric.negative.text
                )}>
                  <TrendIcon className="w-3 h-3 mr-0.5" />
                  {Math.abs(metric.change)}%
                </span>
              </div>
              <div className="space-y-1">
                <p className={tokens.content.data.metric}>
                  {formatNumber(metric.value)}{metric.suffix || ''}
                </p>
                <p className={cn(tokens.content.text.secondary, "text-sm")}>{metric.label}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* キャンペーン一覧 */}
        <div className="lg:col-span-2">
          <Card>
            <div className={cn("px-6 py-4", tokens.structure.border.section)}>
              <div className="flex items-center justify-between">
                <h3 className={tokens.content.heading.section}>最近のキャンペーン</h3>
                <ChevronRight className={cn("w-4 h-4", tokens.content.icon.muted)} />
              </div>
            </div>
            
            <div className="divide-y">
              {activeCampaigns.map((campaign) => {
                const getStatusColor = (status: string) => {
                  switch (status) {
                    case 'active': return cn(tokens.feedback.success.surface, tokens.feedback.success.text);
                    case 'paused': return cn(tokens.feedback.warning.surface, tokens.feedback.warning.text);
                    case 'scheduled': return cn(tokens.feedback.info.surface, tokens.feedback.info.text);
                    default: return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
                  }
                };

                const getStatusLabel = (status: string) => {
                  switch (status) {
                    case 'active': return '配信中';
                    case 'paused': return '一時停止';
                    case 'scheduled': return '予約済み';
                    default: return '下書き';
                  }
                };

                return (
                  <div key={campaign.id} className={cn("px-6 py-4", tokens.interactive.clickable.row)}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className={tokens.content.text.primary}>{campaign.name}</h3>
                          <span className={cn(
                            "inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md",
                            getStatusColor(campaign.status)
                          )}>
                            {getStatusLabel(campaign.status)}
                          </span>
                        </div>
                        
                        <div className={cn("flex items-center gap-6 text-sm mb-2", tokens.content.text.secondary)}>
                          <span className="flex items-center gap-1">
                            <Eye className={cn("w-4 h-4", tokens.content.icon.muted)} />
                            {campaign.openRate}%
                          </span>
                          <span className="flex items-center gap-1">
                            <MousePointer className={cn("w-4 h-4", tokens.content.icon.muted)} />
                            {campaign.clickRate}%
                          </span>
                          <span className="flex items-center gap-1">
                            <Target className={cn("w-4 h-4", tokens.content.icon.muted)} />
                            {campaign.conversionRate}%
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className={cn("text-xs", tokens.content.text.muted)}>
                            {campaign.scheduledDate}
                          </span>
                        </div>
                      </div>
                      
                      <button className={cn("hover:text-gray-600", tokens.content.icon.muted)}>
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* サイドバーコンテンツ */}
        <div className="space-y-6">
          {/* リード状況 */}
          <Card className={tokens.structure.spacing.comfortable}>
            <h3 className={cn(tokens.content.heading.section, "mb-4")}>リード状況</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={tokens.content.text.primary}>総リード数</span>
                <span className={tokens.content.data.metric}>{formatNumber(leadStats.total)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={tokens.content.text.primary}>新規（今月）</span>
                <span className={cn(tokens.content.data.metric, tokens.feedback.success.text)}>+{formatNumber(leadStats.new)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={tokens.content.text.primary}>適格リード</span>
                <span className={tokens.content.data.metric}>{formatNumber(leadStats.qualified)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={tokens.content.text.primary}>ナーチャリング中</span>
                <span className={tokens.content.data.metric}>{formatNumber(leadStats.nurturing)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={tokens.content.text.primary}>ホットリード</span>
                <span className={cn(tokens.content.data.metric, tokens.feedback.error.text)}>{formatNumber(leadStats.hot)}</span>
              </div>
            </div>
          </Card>

          {/* 最近のアクティビティ */}
          <Card>
            <div className={cn("px-4 py-3", tokens.structure.border.section)}>
              <h3 className={tokens.content.heading.section}>アクティビティ</h3>
            </div>
            
            <div className="p-3 space-y-2">
              {recentActivities.map((activity) => {
                const Icon = activity.icon;
                const statusColors = {
                  success: cn(tokens.feedback.success.surface, tokens.feedback.success.icon),
                  info: cn(tokens.feedback.info.surface, tokens.feedback.info.icon),
                  warning: cn(tokens.feedback.warning.surface, tokens.feedback.warning.icon),
                  error: cn(tokens.feedback.error.surface, tokens.feedback.error.icon),
                };
                
                return (
                  <div key={activity.id} className="flex gap-3 p-2">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      statusColors[activity.status as keyof typeof statusColors]
                    )}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-sm font-medium", tokens.content.text.primary)}>{activity.title}</p>
                      <p className={cn("text-xs truncate", tokens.content.text.secondary)}>{activity.description}</p>
                      <p className={cn("text-xs", tokens.content.text.muted)}>{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};
