/**
 * キャンペーン詳細画面
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import {
  Edit,
  Trash2,
  PlayCircle,
  PauseCircle,
  Eye,
  MousePointer,
  Users,
  Target,
  TrendingUp,
  Calendar,
  Clock,
  BarChart3,
} from 'lucide-react';

export interface CampaignDetailProps {
  campaignId: string;
}

export const CampaignDetail: React.FC<CampaignDetailProps> = ({ campaignId }) => {
  const navigate = useNavigate();
  // 実際のアプリケーションでは、campaignIdを使ってAPIからデータを取得
  const campaign = {
    id: campaignId,
    name: '新製品リリース告知',
    description: '顧客向けの新製品紹介メール',
    type: 'email' as const,
    status: 'active' as const,
    sent: 15420,
    openRate: 28.4,
    clickRate: 8.2,
    bounceRate: 1.2,
    conversions: 487,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    scheduledAt: '2024-01-25T09:00:00Z',
    targetAudience: '既存顧客（エンタープライズ）',
    budget: 500000,
    owner: '田中太郎',
    team: 'マーケティング部',
  };


  const getStatusBadge = () => {
    switch (campaign.status) {
      case 'active':
        return <Badge variant="success">配信中</Badge>;
      case 'paused':
        return <Badge variant="warning">一時停止</Badge>;
      case 'scheduled':
        return <Badge variant="info">予約済み</Badge>;
      default:
        return <Badge variant="outline">下書き</Badge>;
    }
  };

  const actions = (
    <>
      {campaign.status === 'active' && (
        <Button intent="outline" size="medium">
          <PauseCircle className="w-4 h-4 mr-2" />
          一時停止
        </Button>
      )}
      {campaign.status === 'paused' && (
        <Button intent="outline" size="medium">
          <PlayCircle className="w-4 h-4 mr-2" />
          再開
        </Button>
      )}
      <Button intent="outline" size="medium">
        <Edit className="w-4 h-4 mr-2" />
        編集
      </Button>
      <Button intent="danger" size="medium">
        <Trash2 className="w-4 h-4 mr-2" />
        削除
      </Button>
    </>
  );

  return (
    <PageLayout
      title={campaign.name}
      subtitle={campaign.description}
      actions={actions}
    >
      <div className="space-y-6">
        {/* ステータスと基本情報 */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>基本情報</h3>
          </div>
          <div className="px-6 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <p className={tokens.content.text.secondary}>ステータス</p>
                <div className="mt-1">{getStatusBadge()}</div>
              </div>
              <div>
                <p className={tokens.content.text.secondary}>タイプ</p>
                <p className={cn("mt-1 font-medium", tokens.content.text.primary)}>メール</p>
              </div>
              <div>
                <p className={tokens.content.text.secondary}>ターゲット</p>
                <p className={cn("mt-1 font-medium", tokens.content.text.primary)}>{campaign.targetAudience}</p>
              </div>
              <div>
                <p className={tokens.content.text.secondary}>予算</p>
                <p className={cn("mt-1 font-medium", tokens.content.text.primary)}>¥{campaign.budget.toLocaleString()}</p>
              </div>
              <div>
                <p className={tokens.content.text.secondary}>責任者</p>
                <p className={cn("mt-1 font-medium", tokens.content.text.primary)}>{campaign.owner}</p>
              </div>
              <div>
                <p className={tokens.content.text.secondary}>担当チーム</p>
                <p className={cn("mt-1 font-medium", tokens.content.text.primary)}>{campaign.team}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* KPIメトリクス */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          <Card className={tokens.structure.spacing.card}>
            <div className="flex items-center justify-between">
              <div>
                <p className={tokens.content.text.secondary}>送信数</p>
                <p className={tokens.content.data.metric}>{campaign.sent.toLocaleString()}</p>
              </div>
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", tokens.structure.container.highlight)}>
                <Users className={cn("w-6 h-6", tokens.content.icon.primary)} />
              </div>
            </div>
          </Card>
          <Card className={tokens.structure.spacing.card}>
            <div className="flex items-center justify-between">
              <div>
                <p className={tokens.content.text.secondary}>開封率</p>
                <p className={tokens.content.data.metric}>{campaign.openRate}%</p>
              </div>
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", tokens.feedback.info.surface)}>
                <Eye className={cn("w-6 h-6", tokens.feedback.info.icon)} />
              </div>
            </div>
          </Card>
          <Card className={tokens.structure.spacing.card}>
            <div className="flex items-center justify-between">
              <div>
                <p className={tokens.content.text.secondary}>クリック率</p>
                <p className={tokens.content.data.metric}>{campaign.clickRate}%</p>
              </div>
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", tokens.feedback.success.surface)}>
                <MousePointer className={cn("w-6 h-6", tokens.feedback.success.icon)} />
              </div>
            </div>
          </Card>
          <Card className={tokens.structure.spacing.card}>
            <div className="flex items-center justify-between">
              <div>
                <p className={tokens.content.text.secondary}>コンバージョン</p>
                <p className={tokens.content.data.metric}>{campaign.conversions}</p>
              </div>
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", tokens.feedback.warning.surface)}>
                <Target className={cn("w-6 h-6", tokens.feedback.warning.icon)} />
              </div>
            </div>
          </Card>
        </div>

        {/* パフォーマンス詳細 */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>パフォーマンス分析</h3>
          </div>
          <div className="px-6 pb-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className={cn("text-sm font-semibold mb-4", tokens.content.text.primary)}>
                  <BarChart3 className="inline-block w-4 h-4 mr-2" />
                  配信メトリクス
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>送信成功率</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>98.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>バウンス率</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>{campaign.bounceRate}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>配信解除率</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>0.3%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>スパム報告率</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>0.02%</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className={cn("text-sm font-semibold mb-4", tokens.content.text.primary)}>
                  <TrendingUp className="inline-block w-4 h-4 mr-2" />
                  エンゲージメント
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>ユニーク開封数</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>4,379</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>ユニーククリック数</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>1,264</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>平均開封時間</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>2.3時間</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={tokens.content.text.secondary}>デバイス別開封（モバイル）</span>
                    <span className={cn("font-medium", tokens.content.text.primary)}>62%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* タイムライン */}
        <Card>
          <div className={cn("px-6 py-4", tokens.structure.border.section)}>
            <h3 className={tokens.content.heading.section}>スケジュール</h3>
          </div>
          <div className="px-6 pb-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Calendar className={cn("w-5 h-5 mt-0.5", tokens.content.icon.muted)} />
                <div>
                  <p className={cn("font-medium", tokens.content.text.primary)}>作成日</p>
                  <p className={tokens.content.text.secondary}>
                    {new Date(campaign.createdAt).toLocaleDateString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className={cn("w-5 h-5 mt-0.5", tokens.content.icon.muted)} />
                <div>
                  <p className={cn("font-medium", tokens.content.text.primary)}>配信予定日時</p>
                  <p className={tokens.content.text.secondary}>
                    {new Date(campaign.scheduledAt).toLocaleString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className={cn("w-5 h-5 mt-0.5", tokens.content.icon.muted)} />
                <div>
                  <p className={cn("font-medium", tokens.content.text.primary)}>最終更新日</p>
                  <p className={tokens.content.text.secondary}>
                    {new Date(campaign.updatedAt).toLocaleDateString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
};