/**
 * MAサービス管理画面
 * Marketing Automation Platform Dashboard
 */

import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { Button } from '@/components/common/Button';
import { Badge, type BadgeVariant } from '@/components/common/Badge';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/common/Card';
import { FormField, TextArea } from '@/components/common/Input';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CampaignList } from '@/components/campaigns/CampaignList';
import { CampaignDetail } from '@/components/campaigns/CampaignDetail';
import { CampaignCreate } from '@/components/campaigns/CampaignCreate';
import { LeadManagement } from '@/components/leads/LeadManagement';
import { EmailManagement } from '@/components/emails/EmailManagement';
import { FormManagement } from '@/components/forms/FormManagement';
import { FormCreate } from '@/components/forms/FormCreate';
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Mail,
  Users,
  Megaphone,
  FileText,
  BarChart3,
  Zap,
  Settings,
  Plus,
  Download,
  Sparkles,
  CheckCircle2,
  PieChart,
} from 'lucide-react';

type SectionId =
  | 'dashboard'
  | 'campaigns'
  | 'leads'
  | 'emails'
  | 'forms'
  | 'automation'
  | 'reports'
  | 'settings';

interface NavItem {
  id: SectionId;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  badge?: {
    variant: BadgeVariant;
    text: string;
  };
}

const NAV_GROUPS: Array<{ label: string; items: NavItem[] }> = [
  {
    label: '概要',
    items: [
      { id: 'dashboard', label: 'ダッシュボード', icon: LayoutDashboard },
      { id: 'campaigns', label: 'キャンペーン', icon: Megaphone, badge: { variant: 'warning', text: 'LIVE' } },
    ],
  },
  {
    label: 'オペレーション',
    items: [
      { id: 'leads', label: 'リード管理', icon: Users },
      { id: 'emails', label: 'メール', icon: Mail },
      { id: 'forms', label: 'フォーム', icon: FileText },
      { id: 'automation', label: 'オートメーション', icon: Zap },
    ],
  },
  {
    label: 'インサイト',
    items: [
      { id: 'reports', label: 'レポート', icon: BarChart3 },
      { id: 'settings', label: '設定', icon: Settings },
    ],
  },
];

const SECTION_COPY: Record<SectionId, { subtitle: string }> = {
  dashboard: { subtitle: '顧客ジャーニー全体を一望し、次の打ち手をチームで共有しましょう。' },
  campaigns: { subtitle: '施策の進行状況とスケジュールを把握し、改善施策をすばやく決めましょう。' },
  leads: { subtitle: '獲得リードから商談移行までの歩留まりを確認し、営業連携を最適化しましょう。' },
  emails: { subtitle: 'メール施策のテンプレートと配信品質を一元管理できます。' },
  forms: { subtitle: 'フォームの配置と成果を把握し、迷わず改善を進めましょう。' },
  automation: { subtitle: '自動化ワークフローの成果と設定状況を俯瞰できます。' },
  reports: { subtitle: 'レポート配信とAIインサイトで成果を即座に共有しましょう。' },
  settings: { subtitle: 'ワークスペース設定とセキュリティをシンプルに保てます。' },
};

const DashboardView: React.FC = () => {
  const actionItems: Array<{ title: string; detail: string; owner: string; cta: string }> = [
    { title: 'フォームを公開', detail: 'テンプレート済みフォームをサイトに埋め込み、すぐにリード獲得を開始します。', owner: '担当: マーケ', cta: 'フォームをプレビュー' },
    { title: 'メールシーケンスを確認', detail: 'ウェルカムメールとフォローアップメールを配信前に確認します。', owner: '担当: オペレーション', cta: 'シーケンスを開く' },
    { title: '営業ハンドオフを整備', detail: 'スコア70以上のリードを営業に自動割り当てします。', owner: '担当: RevOps', cta: '条件を設定' },
  ];

  const progressStats: Array<{ label: string; value: string; helper: string; variant: BadgeVariant }> = [
    { label: '今週のリード', value: '1,284', helper: '+18% vs 先週', variant: 'success' },
    { label: '営業ハンドオフ', value: '24件', helper: 'SLA 6.5時間', variant: 'info' },
    { label: '受注', value: '6件', helper: '+2件', variant: 'success' },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">今日のアクション</Badge>
            <CardTitle>次にやること</CardTitle>
            <CardDescription>迷わず始められるよう、優先タスクを3つに絞りました。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {actionItems.map((item) => (
              <div key={item.title} className="rounded-lg border border-border-subtle bg-surface-raised p-4">
                <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{item.title}</p>
                <p className={cn('text-xs', tokens.content.text.secondary)}>{item.detail}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className={tokens.content.text.secondary}>{item.owner}</span>
                  <Button intent="ghost" size="small">{item.cta}</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">進捗サマリー</Badge>
            <CardTitle>成果の状況</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {progressStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3">
                <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{stat.label}</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className={tokens.content.data.metric}>{stat.value}</span>
                  <Badge variant={stat.variant} size="small">{stat.helper}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section>
        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="success" size="small">施策管理</Badge>
            <CardTitle>キャンペーンの詳細</CardTitle>
            <CardDescription>稼働中のキャンペーンを管理するモジュールです。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className={tokens.content.text.secondary}>テンプレートから作成した施策の編集・ABテスト・配信履歴をここから操作できます。</p>
            <div className="text-center py-4">
              <Button intent="primary" size="small" onClick={() => window.location.href = '/campaigns'}>
                キャンペーン一覧を表示
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};


const CampaignsView: React.FC = () => {
  const campaignList: Array<{ name: string; channel: string; status: '稼働中' | '承認待ち' | '下書き'; metric: string; updatedAt: string }> = [
    { name: '新製品リリース告知', channel: 'メール', status: '稼働中', metric: 'CVR 3.1%', updatedAt: '更新: 2日前' },
    { name: 'ウェビナー参加募集', channel: 'メール & SMS', status: '承認待ち', metric: '登録 612件', updatedAt: '更新: 昨日' },
    { name: 'アップセルキャンペーン', channel: 'メール', status: '稼働中', metric: 'CTR 8.2%', updatedAt: '更新: 3日前' },
    { name: '休眠顧客再活性', channel: 'SMS', status: '下書き', metric: '準備中', updatedAt: '更新: 5日前' },
  ];

  const upcomingSchedules: Array<{ title: string; datetime: string; owner: string; status: BadgeVariant }> = [
    { title: '参考事例ニュースレター', datetime: '2025/03/18 09:00', owner: 'メール', status: 'info' },
    { title: 'オンボーディング第2通', datetime: '2025/03/19 09:30', owner: 'メール', status: 'success' },
    { title: '営業フォローSMS', datetime: '2025/03/20 14:00', owner: 'SMS', status: 'outline' },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">キャンペーン一覧</Badge>
            <CardTitle>運用中の施策</CardTitle>
            <CardDescription>チャネル横断でステータスと成果を確認します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {campaignList.map((campaign) => (
              <div key={campaign.name} className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-raised p-4">
                <div>
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{campaign.name}</p>
                  <p className={cn('text-xs', tokens.content.text.secondary)}>
                    {campaign.channel} · {campaign.updatedAt}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <Badge variant={campaign.status === '稼働中' ? 'success' : campaign.status === '承認待ち' ? 'info' : 'outline'} size="small">
                    {campaign.status}
                  </Badge>
                  <span className={tokens.content.text.secondary}>{campaign.metric}</span>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-between">
            <Button intent="ghost" size="small">キャンペーン一覧を開く</Button>
            <Button intent="primary" size="small" className="gap-2">
              <Plus className="h-4 w-4" /> 新規キャンペーン
            </Button>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">今後のリリース</Badge>
            <CardTitle>配信スケジュール</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingSchedules.map((item) => (
              <div key={item.title} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3">
                <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{item.title}</p>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className={tokens.content.text.secondary}>{item.datetime}</span>
                  <Badge variant={item.status} size="small">{item.owner}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <Button intent="ghost" size="small">スケジュールをすべて表示</Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
};


const LeadsView: React.FC = () => {
  const segmentSummary: Array<{ name: string; leads: number; sqlRate: string; trend: string; positive: boolean }> = [
    { name: 'エンタープライズ', leads: 4829, sqlRate: 'SQL化率 34%', trend: '+12%', positive: true },
    { name: 'ミッドマーケット', leads: 6841, sqlRate: 'SQL化率 22%', trend: '+4%', positive: true },
    { name: 'SMB', leads: 4176, sqlRate: 'SQL化率 18%', trend: '-3%', positive: false },
  ];

  const pipelineStages: Array<{ stage: string; count: number; duration: string; status: '良好' | '注意' }> = [
    { stage: '認知', count: 18240, duration: '滞留 1.2日', status: '良好' },
    { stage: '関心喚起', count: 9421, duration: '滞留 2.8日', status: '良好' },
    { stage: '評価', count: 3124, duration: '滞留 5.1日', status: '注意' },
    { stage: '商談移行', count: 1024, duration: '滞留 2.3日', status: '良好' },
  ];

  const aiSuggestions = [
    '離脱リードには営業担当の動画メッセージを推奨 (CVR +12%)',
    'イベント参加リードに 72 時間以内の資料送付メールを自動化',
    '営業が「高確度」と判定したリードをもとにスコアリングを調整',
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">セグメント</Badge>
            <CardTitle>リード分布の変化</CardTitle>
            <CardDescription>主要セグメントの獲得状況と質を把握しましょう。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {segmentSummary.map((segment) => (
              <div key={segment.name} className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-raised p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-subtle">
                    <PieChart className={cn('h-4 w-4', tokens.content.icon.primary)} />
                  </div>
                  <div>
                    <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{segment.name}</p>
                    <p className={cn('text-xs', tokens.content.text.secondary)}>{segment.sqlRate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={tokens.content.data.metric}>{segment.leads.toLocaleString()}</span>
                  <Badge variant={segment.positive ? 'success' : 'warning'} size="small">{segment.trend}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-between">
            <Button intent="ghost" size="small">リード一覧を開く</Button>
            <Button intent="primary" size="small">新しいリストを作成</Button>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">パイプライン</Badge>
            <CardTitle>ステージ滞留</CardTitle>
            <CardDescription>各ステージの滞在日数とリード数を確認します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pipelineStages.map((stage) => (
              <div key={stage.stage} className="rounded-lg border border-border-subtle p-4">
                <div className="flex items-center justify-between">
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{stage.stage}</p>
                  <Badge variant={stage.status === '良好' ? 'success' : 'warning'} size="small">{stage.status}</Badge>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className={tokens.content.text.secondary}>リード {stage.count.toLocaleString()}</span>
                  <span className={tokens.content.text.secondary}>{stage.duration}</span>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-secondary-subtle">
                  <div
                    className={cn('h-full rounded-full', stage.status === '良好' ? 'bg-success-solid-bg' : 'bg-warning-solid-bg')}
                    style={{ width: `${Math.min(100, stage.count / 200)}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <Button intent="ghost" size="small">パイプラインを詳細表示</Button>
          </CardFooter>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="outline" size="small">営業移行</Badge>
            <CardTitle>自動スコアリング</CardTitle>
            <CardDescription>AI スコアと営業SLAの状況を確認します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 p-4">
              <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>スコアリングモデル v3.2</p>
              <p className={cn('text-xs', tokens.content.text.secondary)}>予測精度 92% · 閾値 78pt</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 p-4">
              <div className="flex items-center justify-between">
                <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>過去7日間の営業移行</p>
                <Badge variant="success" size="small">312件</Badge>
              </div>
              <p className={cn('mt-1 text-xs', tokens.content.text.secondary)}>SLA遵守率 96%</p>
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button intent="primary" size="small" className="gap-2">
              <Plus className="h-4 w-4" /> スコアリングを編集
            </Button>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="success" size="small">AIコパイロット</Badge>
            <CardTitle>自動提案</CardTitle>
            <CardDescription>ターゲティングや次アクションに関する自動提案を確認します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiSuggestions.map((suggestion) => (
              <div key={suggestion} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3 text-sm">
                {suggestion}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

const EmailsView: React.FC = () => {
  const topTemplates: Array<{ name: string; metric: string; updatedAt: string }> = [
    { name: 'オンボーディングシリーズ', metric: 'CVR 5.4%', updatedAt: '更新: 2日前' },
    { name: 'リテンションキャンペーン', metric: '開封率 38%', updatedAt: '更新: 5日前' },
    { name: 'アップセル提案', metric: 'CTR 11%', updatedAt: '更新: 12日前' },
  ];

  const deliverability = [
    { provider: 'Gmail', inbox: '98%', spam: '1.4%', trend: '+0.6%' },
    { provider: 'Outlook', inbox: '95%', spam: '2.1%', trend: '+0.2%' },
    { provider: 'Yahoo', inbox: '93%', spam: '3.4%', trend: '-0.9%' },
  ];

  const experiments = [
    { title: '件名: パーソナライズ vs シンプル', status: '計測中', uplift: '+6.2pt' },
    { title: 'CTAボタン色: ネイビー vs オレンジ', status: '勝者決定', uplift: '+3.1pt' },
  ];

  const aiCopy = [
    '暗号化通信サービスのセキュリティメリットを強調した導入文を生成しました。',
    '情報システム部長向けにトーンを調整した件名案を3件提案しています。',
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">テンプレートライブラリ</Badge>
            <CardTitle>高パフォーマンスメール</CardTitle>
            <CardDescription>成果の高いテンプレートをワンクリックで適用できます。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {topTemplates.map((template) => (
              <div key={template.name} className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-raised p-4">
                <div>
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{template.name}</p>
                  <p className={cn('text-xs', tokens.content.text.secondary)}>{template.metric}</p>
                  <p className={cn('text-xs', tokens.content.text.secondary)}>{template.updatedAt}</p>
                </div>
                <Button intent="ghost" size="small">適用</Button>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-between">
            <Button intent="ghost" size="small">テンプレート一覧を開く</Button>
            <Button intent="primary" size="small" className="gap-2">
              <Plus className="h-4 w-4" /> 新規メールを作成
            </Button>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">配信品質</Badge>
            <CardTitle>デリバラビリティ監視</CardTitle>
            <CardDescription>主要プロバイダーの受信箱到達率を把握しましょう。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {deliverability.map((item) => (
              <div key={item.provider} className="rounded-lg border border-border-subtle p-4">
                <div className="flex items-center justify-between">
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{item.provider}</p>
                  <span className={cn('text-xs', tokens.content.text.secondary)}>到達率 {item.inbox}</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className={tokens.content.text.secondary}>スパム率 {item.spam}</span>
                  <Badge variant={item.trend.startsWith('+') ? 'success' : 'warning'} size="small">{item.trend}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <Button intent="ghost" size="small">配信品質レポートを開く</Button>
          </CardFooter>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="outline" size="small">コンテンツ</Badge>
            <CardTitle>AIコピーアシスト</CardTitle>
            <CardDescription>ブランドトーンを保ちながら高速でコピーを生成します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiCopy.map((item, index) => (
              <div key={index} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3 text-sm">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">ABテスト</Badge>
            <CardTitle>テスト管理</CardTitle>
            <CardDescription>テストの進捗と効果を追跡します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {experiments.map((experiment) => (
              <div key={experiment.title} className="rounded-lg border border-border-subtle bg-surface-raised p-4">
                <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{experiment.title}</p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <Badge variant={experiment.status === '勝者決定' ? 'success' : 'info'} size="small">{experiment.status}</Badge>
                  <span className={tokens.content.text.secondary}>リフト {experiment.uplift}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

const FormsView: React.FC = () => {
  const forms = [
    { name: '製品デモ申込', status: '運用中', views: '閲覧 12,840', conversions: 'CV 1,284 (10%)' },
    { name: '資料ダウンロード', status: '最適化中', views: '閲覧 8,420', conversions: 'CV 1,126 (13%)' },
    { name: 'ウェビナー参加登録', status: 'ドラフト', views: '閲覧 4,612', conversions: 'CV 846 (18%)' },
  ];

  const aiHints = [
    '入力項目は5つ以下に絞り、追加情報はステップ2へ遷移させましょう。',
    'CTAボタンはファーストビュー内に配置し、対照色で視認性を高めましょう。',
    '検証済みテンプレートを複製して高速にフォームを立ち上げましょう。',
  ];

  const embedSteps = [
    { step: 'Step 1', content: '設置コードをコピーしてサイトに貼り付ける' },
    { step: 'Step 2', content: 'タグを設定し、キャンペーンに紐付ける' },
    { step: 'Step 3', content: 'テスト送信で完了を確認' },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">フォーム一覧</Badge>
            <CardTitle>コンバージョンファネル</CardTitle>
            <CardDescription>入力率・離脱箇所・コンバージョンをまとめて可視化します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {forms.map((form) => (
              <div key={form.name} className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-raised p-4">
                <div>
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{form.name}</p>
                  <p className={cn('text-xs', tokens.content.text.secondary)}>{form.status}</p>
                </div>
                <div className="text-right text-xs">
                  <p className={tokens.content.text.secondary}>{form.views}</p>
                  <p className={tokens.content.text.secondary}>{form.conversions}</p>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <div className="flex items-center gap-2">
              <Button intent="ghost" size="small">フォーム一覧を開く</Button>
              <Button intent="primary" size="small" className="gap-2">
                <Plus className="h-4 w-4" /> 新規フォームを作成
              </Button>
            </div>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">設置ガイド</Badge>
            <CardTitle>フォームの埋め込み</CardTitle>
            <CardDescription>3 ステップでサイトへ設置できます。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {embedSteps.map((step) => (
              <div key={step.step} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3 text-sm">
                <span className="mr-2 font-semibold">{step.step}</span>
                {step.content}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="outline" size="small">AIヒント</Badge>
            <CardTitle>フォーム設計のベストプラクティス</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiHints.map((hint, index) => (
              <div key={index} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3 text-sm">
                {hint}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">ナーチャリング手順</Badge>
            <CardTitle>フォローアップ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border border-border-subtle bg-surface-raised p-4">Step 1: 入力直後にサンクスメール</div>
            <div className="rounded-lg border border-border-subtle bg-surface-raised p-4">Step 2: 24時間後に製品紹介資料を送付</div>
            <div className="rounded-lg border border-border-subtle bg-surface-raised p-4">Step 3: スコア60以上で営業にSlack通知</div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

const AutomationView: React.FC = () => {
  const programs: Array<{ name: string; steps: number; status: '稼働中' | '承認待ち' | 'テスト中'; result: string }> = [
    { name: 'ウェルカムシリーズ', steps: 7, status: '稼働中', result: '+18% CVR' },
    { name: 'リード育成 (B2B)', steps: 9, status: '稼働中', result: '+11% SQL' },
    { name: '休眠リード再活性', steps: 5, status: 'テスト中', result: '+5% オープン' },
  ];

  const journeyPreview = [
    'Step 1 エントリートリガー: 登録+属性フィルター',
    'Step 2 分岐: 開封/未開封でシーケンス分岐',
    'Step 3 分岐: スコア80以上で営業ハンドオフ',
  ];

  const aiHighlights = [
    { label: '推奨アクション', detail: 'ウェルカムシーケンスに製品デモ動画を追加 (CVR +8%)' },
    { label: 'データ同期', detail: 'Salesforce との連携を実行中 · 完了まで 3 分' },
    { label: '成果サマリー', detail: '今週の自動化による受注 6 件 / 予測売上 +2.8 百万円' },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">ワークフロー</Badge>
            <CardTitle>自動化プログラム</CardTitle>
            <CardDescription>フェーズと成果を一覧し、改善ポイントを把握しましょう。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {programs.map((program) => (
              <div key={program.name} className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-raised p-4">
                <div>
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{program.name}</p>
                  <p className={cn('text-xs', tokens.content.text.secondary)}>ステップ数 {program.steps}</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <Badge variant={program.status === '稼働中' ? 'success' : program.status === '承認待ち' ? 'info' : 'warning'} size="small">
                    {program.status}
                  </Badge>
                  <span className={tokens.content.text.secondary}>{program.result}</span>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-between">
            <Button intent="ghost" size="small">自動化一覧を開く</Button>
            <Button intent="primary" size="small" className="gap-2">
              <Plus className="h-4 w-4" /> 新規ワークフロー
            </Button>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">ジャーニープレビュー</Badge>
            <CardTitle>キャンバスの概観</CardTitle>
            <CardDescription>主要な分岐とハンドオフ条件を確認できます。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {journeyPreview.map((step) => (
              <div key={step} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3 text-sm">
                {step}
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <Button intent="ghost" size="small">キャンバスを開く</Button>
          </CardFooter>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="outline" size="small">AIアシスタント</Badge>
            <CardTitle>自動化の推奨</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiHighlights.map((item) => (
              <div key={item.label} className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3">
                <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{item.label}</p>
                <p className={cn('text-xs', tokens.content.text.secondary)}>{item.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">共有</Badge>
            <CardTitle>Slack通知</CardTitle>
            <CardDescription>営業チームと成果を共有するチャンネルを確認します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border border-border-subtle bg-surface-raised p-4">Slack #automation · 朝 9:00 に結果を共有</div>
            <div className="rounded-lg border border-border-subtle bg-surface-raised p-4">メールダイジェスト · 月曜 8:30 に配信</div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button intent="ghost" size="small">通知設定を編集</Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
};

const ReportsView: React.FC = () => {
  const reports = [
    { name: '経営層向けサマリー', cadence: '毎週月曜 09:00', channel: 'Slack / Email', owner: '経営企画' },
    { name: 'チャネルROI分析', cadence: '毎週木曜 14:00', channel: 'Email', owner: 'マーケアナリスト' },
    { name: '営業連携スコア', cadence: '毎日 18:00', channel: 'CRM連携', owner: 'Inside Sales' },
  ];

  const insights = [
    { tone: 'warning' as const, message: 'コンバージョン率が前週比 -0.4pt。ランディングページを確認しましょう。' },
    { tone: 'success' as const, message: 'エンタープライズセグメントのLTVが過去最高 (+12%)。' },
    { tone: 'success' as const, message: 'メールとSMS併用で初回レスポンス速度が 18% 改善。' },
  ];

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">レポート配信</Badge>
            <CardTitle>自動レポート一覧</CardTitle>
            <CardDescription>ステークホルダー別にレポート配信を自動化します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {reports.map((report) => (
              <div key={report.name} className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-raised p-4">
                <div>
                  <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>{report.name}</p>
                  <p className={cn('text-xs', tokens.content.text.secondary)}>配信頻度: {report.cadence}</p>
                </div>
                <div className="text-right text-xs">
                  <p className={tokens.content.text.secondary}>チャネル: {report.channel}</p>
                  <p className={tokens.content.text.secondary}>オーナー: {report.owner}</p>
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <div className="flex items-center gap-2">
              <Button intent="ghost" size="small">レポート一覧を開く</Button>
              <Button intent="primary" size="small" className="gap-2">
                <Plus className="h-4 w-4" /> 新しいレポートを作成
              </Button>
            </div>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">自動生成インサイト</Badge>
            <CardTitle>ハイライト</CardTitle>
            <CardDescription>AI が注目すべき指標と要因を要約します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {insights.map((insight, index) => (
              <div
                key={index}
                className={cn(
                  'rounded-lg border border-border-subtle px-4 py-3 text-sm',
                  insight.tone === 'warning' ? tokens.feedback.warning.surface : tokens.feedback.success.surface
                )}
              >
                <span className={tokens.content.text.primary}>{insight.message}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="outline" size="small">共有</Badge>
            <CardTitle>共有履歴</CardTitle>
            <CardDescription>誰にいつレポートを届けたかを追跡します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3">3月18日 · 経営層向けサマリーをSlackに投稿</div>
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3">3月17日 · 営業連携スコアをCRMに同期</div>
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3">3月15日 · ROI分析レポートをメール送信</div>
          </CardContent>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">テンプレート</Badge>
            <CardTitle>レポートテンプレート</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {['エグゼクティブサマリー', '週次チャネルレビュー', '営業連携ステータス'].map((template) => (
              <div key={template} className="flex items-center justify-between rounded-lg border border-border-subtle bg-secondary-subtle/60 px-4 py-3 text-sm">
                <span>{template}</span>
                <Button intent="ghost" size="small">テンプレを開く</Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

const SettingsView: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 2xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="primary" size="small">ワークスペース設定</Badge>
            <CardTitle>基本情報</CardTitle>
            <CardDescription>ブランド体験に影響する情報を管理します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <FormField label="会社名" placeholder="株式会社マーケティングオートメーション" fullWidth />
            <FormField label="管理者メールアドレス" placeholder="admin@example.com" type="email" fullWidth />
            <div className="grid gap-5 md:grid-cols-2">
              <FormField label="主要通貨" placeholder="JPY" fullWidth />
              <FormField label="タイムゾーン" placeholder="Asia/Tokyo" fullWidth />
            </div>
            <div>
              <label className={cn('mb-1 block text-sm font-medium', tokens.content.text.primary)}>シグネチャ</label>
              <TextArea rows={4} placeholder="株式会社マーケティングオートメーション
Customer Success Team" fullWidth />
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-3">
            <Button intent="ghost" size="small">キャンセル</Button>
            <Button intent="primary" size="small" className="gap-2">
              <CheckCircle2 className="h-4 w-4" /> 変更を保存
            </Button>
          </CardFooter>
        </Card>

        <Card variant="outline">
          <CardHeader className="space-y-2">
            <Badge variant="info" size="small">セキュリティ</Badge>
            <CardTitle>アクセスと連携</CardTitle>
            <CardDescription>SSOやAPIキー、監査ログを統合管理します。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 p-4">
              <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>SSO (SAML) 接続</p>
              <p className={cn('text-xs', tokens.content.text.secondary)}>最終同期: 12分前 / IdP: Okta</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 p-4">
              <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>APIキー</p>
              <p className={cn('text-xs', tokens.content.text.secondary)}>環境別にアクセス権を管理</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-secondary-subtle/60 p-4">
              <p className={cn('text-sm font-semibold', tokens.content.text.primary)}>監査ログ</p>
              <p className={cn('text-xs', tokens.content.text.secondary)}>主要イベントは90日間保持</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // パスからアクティブセクションを判定
  const getActiveSection = (): SectionId => {
    const path = location.pathname;
    if (path.startsWith('/campaigns')) return 'campaigns';
    if (path.startsWith('/leads')) return 'leads';
    if (path.startsWith('/emails')) return 'emails';
    if (path.startsWith('/forms')) return 'forms';
    if (path.startsWith('/automation')) return 'automation';
    if (path.startsWith('/reports')) return 'reports';
    if (path.startsWith('/settings')) return 'settings';
    return 'dashboard';
  };

  const activeSection = getActiveSection();

  const handleNavigation = (sectionId: SectionId) => {
    if (sectionId === 'dashboard') {
      navigate('/');
    } else {
      navigate(`/${sectionId}`);
    }
  };

  return (
    <SidebarProvider defaultOpen>
      <Sidebar className={tokens.structure.border.subtle}>
        <SidebarHeader className={cn('px-4 py-4', tokens.structure.border.section)}>
          <div className="flex items-center gap-3">
            <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', tokens.structure.container.brand)}>
              <Sparkles className={cn('h-5 w-5', tokens.content.icon.onBrand)} />
            </div>
            <div className="flex flex-col">
              <span className={cn('text-sm font-semibold', tokens.content.text.primary)}>Growth Studio</span>
              <span className={cn('text-xs', tokens.content.text.secondary)}>Enterprise Workspace</span>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent className="flex-1 space-y-6 px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-2">
              <p className={cn('px-3 text-[11px] font-semibold uppercase tracking-[0.18em]', tokens.content.text.helper)}>
                {group.label}
              </p>
              <SidebarMenu className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => handleNavigation(item.id)}
                        isActive={isActive}
                        className={cn(
                          tokens.interactive.nav.item.base,
                          'w-full justify-start gap-3',
                          isActive ? tokens.interactive.nav.item.active : tokens.interactive.nav.item.inactive
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="text-sm font-medium">{item.label}</span>
                        {item.badge && (
                          <Badge variant={item.badge.variant} size="small" className="ml-auto">
                            {item.badge.text}
                          </Badge>
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </div>
          ))}
        </SidebarContent>

        <SidebarFooter className={cn('px-3 pb-4', tokens.structure.border.section)}>
          <div className="space-y-3 rounded-lg border border-border-subtle bg-secondary-subtle p-4">
            <div className="flex items-center gap-2">
              <Sparkles className={cn('h-4 w-4', tokens.content.icon.primary)} />
              <span className={cn('text-sm font-semibold', tokens.content.text.primary)}>AIアシストを有効化</span>
            </div>
            <p className={cn('text-xs', tokens.content.text.secondary)}>
              施策の優先順位付けとコンテンツ生成を自動化して、チームの生産性を高めましょう。
            </p>
            <Button intent="primary" size="small" className="w-full">
              無料トライアルを開始
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="flex min-h-screen flex-1 flex-col">
        <main className={tokens.structure.page.main}>
          <div className={cn(tokens.structure.page.content, 'space-y-8')}>
            <div className="flex items-start gap-3">
              <SidebarTrigger />
            </div>
            
            <Routes>
              <Route path="/" element={
                <PageLayout
                  title="ダッシュボード"
                  subtitle={SECTION_COPY.dashboard.subtitle}
                >
                  <DashboardView />
                </PageLayout>
              } />
              <Route path="/campaigns" element={<CampaignList />} />
              <Route path="/campaigns/new" element={<CampaignCreate />} />
              <Route path="/campaigns/:id" element={<CampaignDetail campaignId="1" />} />
              <Route path="/leads" element={
                <PageLayout
                  title="リード管理"
                  subtitle={SECTION_COPY.leads.subtitle}
                >
                  <LeadManagement />
                </PageLayout>
              } />
              <Route path="/emails" element={
                <PageLayout
                  title="メール"
                  subtitle={SECTION_COPY.emails.subtitle}
                >
                  <EmailManagement />
                </PageLayout>
              } />
              <Route path="/forms" element={
                <PageLayout
                  title="フォーム"
                  subtitle={SECTION_COPY.forms.subtitle}
                >
                  <FormManagement />
                </PageLayout>
              } />
              <Route path="/automation" element={
                <PageLayout
                  title="オートメーション"
                  subtitle={SECTION_COPY.automation.subtitle}
                >
                  <AutomationView />
                </PageLayout>
              } />
              <Route path="/reports" element={
                <PageLayout
                  title="レポート"
                  subtitle={SECTION_COPY.reports.subtitle}
                >
                  <ReportsView />
                </PageLayout>
              } />
              <Route path="/forms/new" element={<FormCreate />} />
              <Route path="/settings" element={
                <PageLayout
                  title="設定"
                  subtitle={SECTION_COPY.settings.subtitle}
                >
                  <SettingsView />
                </PageLayout>
              } />
            </Routes>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App;
