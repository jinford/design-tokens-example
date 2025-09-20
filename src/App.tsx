import React, { useState } from 'react';
import { ThemeProvider } from '@/contexts/ThemeProvider';
import { Sidebar } from '@/components/layouts/Sidebar';
import { Header } from '@/components/layouts/Header';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { ChartCard } from '@/components/dashboard/ChartCard';
import { DataTable } from '@/components/dashboard/DataTable';
import { ButtonSamples } from '@/components/dashboard/ButtonSamples';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { NotificationBadge } from '@/components/dashboard/NotificationBadge';
import { TabExample } from '@/components/dashboard/TabExample';
import { ColorUsageGuide } from '@/components/dashboard/ColorUsageGuide';
import { ColorTokenShowcase } from '@/components/dashboard/ColorTokenShowcase';
import { ThemeCustomizer } from '@/components/ThemeCustomizer';
import { FloatingThemePanel } from '@/components/FloatingThemePanel';
import { Button } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import * as Icons from 'lucide-react';

const {
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Package,
  UserCheck,
  Activity,
  CreditCard,
  Plus,
  Edit,
  Trash2
} = Icons;

// サンプルデータ
const chartData = [
  { name: '1月', sales: 4000, users: 2400 },
  { name: '2月', sales: 3000, users: 1398 },
  { name: '3月', sales: 2000, users: 9800 },
  { name: '4月', sales: 2780, users: 3908 },
  { name: '5月', sales: 1890, users: 4800 },
  { name: '6月', sales: 2390, users: 3800 },
];

const barChartData = [
  { name: '月曜', orders: 120 },
  { name: '火曜', orders: 132 },
  { name: '水曜', orders: 101 },
  { name: '木曜', orders: 134 },
  { name: '金曜', orders: 90 },
  { name: '土曜', orders: 230 },
  { name: '日曜', orders: 210 },
];

const tableData = [
  { id: 1, name: '田中太郎', email: 'tanaka@example.com', role: '管理者', status: 'アクティブ', lastLogin: '2024-01-15' },
  { id: 2, name: '佐藤花子', email: 'sato@example.com', role: '編集者', status: 'アクティブ', lastLogin: '2024-01-14' },
  { id: 3, name: '鈴木一郎', email: 'suzuki@example.com', role: 'ユーザー', status: '非アクティブ', lastLogin: '2024-01-10' },
  { id: 4, name: '高橋美咲', email: 'takahashi@example.com', role: 'ユーザー', status: 'アクティブ', lastLogin: '2024-01-15' },
  { id: 5, name: '渡辺健二', email: 'watanabe@example.com', role: '編集者', status: 'アクティブ', lastLogin: '2024-01-13' },
  { id: 6, name: '伊藤さくら', email: 'ito@example.com', role: 'ユーザー', status: 'アクティブ', lastLogin: '2024-01-15' },
  { id: 7, name: '山田太一', email: 'yamada@example.com', role: 'ユーザー', status: '保留中', lastLogin: '2024-01-08' },
  { id: 8, name: '中村真理', email: 'nakamura@example.com', role: '管理者', status: 'アクティブ', lastLogin: '2024-01-15' },
];

const productData = [
  { id: 1, name: 'ワイヤレスイヤホン Pro', category: '電子機器', price: '¥12,800', stock: 45, status: '在庫あり' },
  { id: 2, name: 'スマートウォッチ X5', category: '電子機器', price: '¥35,000', stock: 12, status: '在庫少' },
  { id: 3, name: 'ノートPC 15インチ', category: 'コンピュータ', price: '¥128,000', stock: 8, status: '在庫少' },
  { id: 4, name: 'USBメモリ 64GB', category: 'アクセサリー', price: '¥2,980', stock: 120, status: '在庫あり' },
  { id: 5, name: 'ワイヤレスマウス', category: 'アクセサリー', price: '¥3,500', stock: 0, status: '在庫切れ' },
  { id: 6, name: 'キーボード メカニカル', category: 'アクセサリー', price: '¥15,800', stock: 25, status: '在庫あり' },
  { id: 7, name: 'Webカメラ HD', category: '電子機器', price: '¥6,800', stock: 5, status: '在庫少' },
  { id: 8, name: 'モニター 27インチ', category: 'コンピュータ', price: '¥45,000', stock: 18, status: '在庫あり' },
];

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'settings':
        return (
          <div className="p-6 space-y-6">
            <h2 className="text-2xl font-bold">テーマ設定</h2>
            <ColorTokenShowcase />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ButtonSamples />
              <ColorUsageGuide />
            </div>
            <ThemeCustomizer />
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6 space-y-6">
            {/* ヘッダーエリア */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
              <div>
                <h2 className="text-3xl font-bold">アナリティクス ダッシュボード</h2>
                <p className="text-font-muted mt-1">リアルタイム業績データと詳細分析</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <Icons.Calendar className="h-4 w-4 mr-2" />
                  今月
                </Button>
                <Button variant="outline" size="sm">
                  <Icons.TrendingUp className="h-4 w-4 mr-2" />
                  比較分析
                </Button>
                <Button variant="secondary">
                  <Icons.Download className="h-4 w-4 mr-2" />
                  PDF エクスポート
                </Button>
                <Button>
                  <Icons.RefreshCw className="h-4 w-4 mr-2" />
                  リアルタイム更新
                </Button>
              </div>
            </div>

            {/* アラート・通知バー */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-warning-subtle-bg border border-warning-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Icons.AlertTriangle className="h-5 w-5 text-warning-subtle-fg" />
                  <div>
                    <p className="text-sm font-medium text-warning-subtle-fg">目標未達成のアラート</p>
                    <p className="text-xs text-font-muted">今月の売上目標まで残り15%です</p>
                  </div>
                </div>
              </div>
              <div className="bg-success-subtle-bg border border-success-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Icons.TrendingUp className="h-5 w-5 text-success-subtle-fg" />
                  <div>
                    <p className="text-sm font-medium text-success-subtle-fg">新記録達成！</p>
                    <p className="text-xs text-font-muted">日次アクティブユーザー数が過去最高を更新</p>
                  </div>
                </div>
              </div>
            </div>

            {/* KPI カード */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="総収益"
                value="¥15,234,567"
                description="今四半期の総売上"
                icon={DollarSign}
                trend={{ value: 34.2, isPositive: true }}
              />
              <StatsCard
                title="コンバージョン率"
                value="2.8%"
                description="今月のCV率"
                icon={TrendingUp}
                trend={{ value: 0.5, isPositive: true }}
              />
              <StatsCard
                title="平均注文額"
                value="¥8,450"
                description="AOV"
                icon={Icons.CreditCard}
                trend={{ value: 12.3, isPositive: false }}
              />
              <StatsCard
                title="リピート率"
                value="47.2%"
                description="リピート購入率"
                icon={Icons.RotateCcw}
                trend={{ value: 8.1, isPositive: true }}
              />
            </div>

            {/* チャートエリア */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard
                title="売上推移（年間）"
                description="過去12ヶ月の売上推移"
                data={[
                  { name: '1月', sales: 8000, target: 7500 },
                  { name: '2月', sales: 7200, target: 8000 },
                  { name: '3月', sales: 9500, target: 8500 },
                  { name: '4月', sales: 8800, target: 9000 },
                  { name: '5月', sales: 10200, target: 9500 },
                  { name: '6月', sales: 11800, target: 10000 },
                  { name: '7月', sales: 13200, target: 11000 },
                  { name: '8月', sales: 12400, target: 12000 },
                  { name: '9月', sales: 14600, target: 13000 },
                  { name: '10月', sales: 15800, target: 14000 },
                  { name: '11月', sales: 17200, target: 15000 },
                  { name: '12月', sales: 19800, target: 16000 },
                ]}
                type="line"
                dataKeys={[
                  { key: 'sales', color: 'var(--chart-1)', name: '実売上' },
                  { key: 'target', color: 'var(--chart-2)', name: '目標' },
                ]}
              />
              <ChartCard
                title="流入チャネル別売上"
                description="チャネル別売上構成"
                data={[
                  { name: 'オーガニック検索', value: 4800 },
                  { name: 'ソーシャルメディア', value: 3200 },
                  { name: 'ダイレクト', value: 2800 },
                  { name: 'リファラル', value: 1800 },
                  { name: '広告', value: 2400 },
                ]}
                type="bar"
                dataKeys={[
                  { key: 'value', color: 'var(--chart-3)', name: '売上' },
                ]}
              />
            </div>

            {/* パフォーマンス分析 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>地域別パフォーマンス</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { region: '関東', sales: '¥5,234,567', growth: 23.5, users: 2840 },
                        { region: '関西', sales: '¥3,456,789', growth: 18.2, users: 1920 },
                        { region: '中部', sales: '¥2,345,678', growth: 15.8, users: 1450 },
                        { region: '九州', sales: '¥1,567,890', growth: 12.3, users: 980 },
                        { region: '北海道・東北', sales: '¥1,234,567', growth: 8.9, users: 760 },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-surface-overlay rounded-lg">
                          <div>
                            <p className="font-medium">{item.region}</p>
                            <p className="text-sm text-font-muted">{item.users}人のユーザー</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{item.sales}</p>
                            <div className="flex items-center gap-1 text-sm">
                              <TrendingUp className={`h-3 w-3 ${item.growth > 15 ? 'text-success' : 'text-warning'}`} />
                              <span className={item.growth > 15 ? 'text-success' : 'text-warning'}>
                                +{item.growth}%
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>トップ商品</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: 'ワイヤレスイヤホン Pro', sales: 234, revenue: '¥2,995,200' },
                        { name: 'スマートウォッチ X5', sales: 89, revenue: '¥3,115,000' },
                        { name: 'ノートPC 15インチ', sales: 67, revenue: '¥8,576,000' },
                        { name: 'キーボード メカニカル', sales: 156, revenue: '¥2,464,800' },
                        { name: 'モニター 27インチ', sales: 78, revenue: '¥3,510,000' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="text-sm font-medium truncate">{item.name}</p>
                            <p className="text-xs text-font-muted">{item.sales}個販売</p>
                          </div>
                          <p className="text-sm font-semibold">{item.revenue}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );
      case 'contacts':
        return (
          <div className="p-6 space-y-6">
            {/* ヘッダー */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-font-default">コンタクト管理</h1>
                <p className="text-font-muted text-sm">リード・顧客の一元管理とナーチャリング</p>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-font-muted" />
                  <input
                    type="text"
                    placeholder="検索..."
                    className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input-bg focus:border-input-focus-border outline-none text-sm w-48"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Icons.Filter className="h-4 w-4 mr-2" />
                  フィルター
                </Button>
                <Button size="sm">
                  <Icons.Plus className="h-4 w-4 mr-2" />
                  新規追加
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {/* 左側：メインコンテンツ */}
              <div className="col-span-8 space-y-4">
                {/* ファネル分析 */}
                <Card className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-base">ファネル分析</h3>
                    <span className="text-sm text-font-muted">過去30日間</span>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="text-center p-3 bg-surface-overlay rounded-lg">
                      <div className="text-2xl font-bold text-primary">1,245</div>
                      <div className="text-sm text-font-muted">訪問者</div>
                      <div className="text-sm text-success">+12%</div>
                    </div>
                    <div className="text-center p-3 bg-surface-overlay rounded-lg">
                      <div className="text-2xl font-bold text-primary">384</div>
                      <div className="text-sm text-font-muted">リード</div>
                      <div className="text-sm text-success">30.8%</div>
                    </div>
                    <div className="text-center p-3 bg-surface-overlay rounded-lg">
                      <div className="text-2xl font-bold text-primary">92</div>
                      <div className="text-sm text-font-muted">MQL</div>
                      <div className="text-sm text-success">23.9%</div>
                    </div>
                    <div className="text-center p-3 bg-surface-overlay rounded-lg">
                      <div className="text-2xl font-bold text-primary">28</div>
                      <div className="text-sm text-font-muted">顧客化</div>
                      <div className="text-sm text-success">30.4%</div>
                    </div>
                  </div>
                </Card>

                {/* コンタクトテーブル */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">コンタクトリスト</CardTitle>
                        <span className="text-sm px-2 py-1 bg-primary-subtle rounded-full text-primary">
                          {tableData.length}件
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Icons.Grid className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Icons.List className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <table className="w-full text-sm">
                      <thead className="border-y border-border bg-surface-overlay">
                        <tr>
                          <th className="text-left font-medium text-font-muted p-3">
                            <input type="checkbox" className="rounded h-3 w-3" />
                          </th>
                          <th className="text-left font-medium text-font-muted p-2">コンタクト</th>
                          <th className="text-left font-medium text-font-muted p-2">会社</th>
                          <th className="text-center font-medium text-font-muted p-2">スコア</th>
                          <th className="text-center font-medium text-font-muted p-2">ステージ</th>
                          <th className="text-left font-medium text-font-muted p-2">担当</th>
                          <th className="text-left font-medium text-font-muted p-2">最終活動</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.slice(0, 8).map((contact) => (
                          <tr key={contact.id} className="border-b border-border hover:bg-surface-overlay group">
                            <td className="p-2">
                              <input type="checkbox" className="rounded h-3 w-3" />
                            </td>
                            <td className="p-2">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-primary-subtle rounded-full flex items-center justify-center">
                                  <span className="text-xs font-semibold text-primary">
                                    {contact.name.charAt(0)}
                                  </span>
                                </div>
                                <div>
                                  <div className="font-medium">{contact.name}</div>
                                  <div className="text-font-muted">{contact.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-2">
                              <div>{contact.company}</div>
                              <div className="text-font-muted">{contact.role}</div>
                            </td>
                            <td className="p-2 text-center">
                              <div className="inline-flex items-center gap-1">
                                <div className="w-10 bg-surface-overlay rounded-full h-1">
                                  <div className="bg-primary h-1 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                                <span className="font-bold text-primary">85</span>
                              </div>
                            </td>
                            <td className="p-2 text-center">
                              <span className={`px-1.5 py-0.5 rounded-full ${
                                contact.status === 'アクティブ' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                                contact.status === '保留中' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                                'bg-info-subtle-bg text-info-subtle-fg'
                              }`}>
                                {contact.status === 'アクティブ' ? 'MQL' : 
                                 contact.status === '保留中' ? 'リード' : 'SQL'}
                              </span>
                            </td>
                            <td className="p-2">
                              <div className="flex items-center gap-1">
                                <div className="w-5 h-5 bg-surface-overlay rounded-full"></div>
                                <span>山田</span>
                              </div>
                            </td>
                            <td className="p-2">
                              <div>{contact.lastLogin}</div>
                              <div className="text-font-muted">メール開封</div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </CardContent>
                </Card>
              </div>

              {/* 右側：サイドバー */}
              <div className="col-span-4 space-y-3">
                {/* アクティビティタイムライン */}
                <Card className="p-3">
                  <h3 className="font-semibold text-sm mb-2">最近のアクティビティ</h3>
                  <div className="space-y-2">
                    {[
                      { icon: Icons.Mail, text: 'メール配信完了', time: '10分前', color: 'text-primary' },
                      { icon: Icons.UserPlus, text: '新規リード3件', time: '1時間前', color: 'text-success' },
                      { icon: Icons.Phone, text: '山田様と通話', time: '2時間前', color: 'text-info-subtle-fg' },
                      { icon: Icons.FileText, text: '商談メモ追加', time: '3時間前', color: 'text-warning-subtle-fg' },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-6 h-6 bg-surface-overlay rounded flex items-center justify-center">
                          <activity.icon className={`h-3 w-3 ${activity.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-medium">{activity.text}</p>
                          <p className="text-xs text-font-muted">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* タスク */}
                <Card className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-sm">タスク</h3>
                    <Button variant="ghost" size="sm" className="h-5 w-5 p-0">
                      <Icons.Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { text: 'フォローアップメール', due: '今日', pri: 'high' },
                      { text: '商談資料準備', due: '明日', pri: 'medium' },
                      { text: '契約書レビュー', due: '3日後', pri: 'low' },
                    ].map((task, i) => (
                      <div key={i} className="flex items-center gap-1.5 p-1.5 bg-surface-overlay rounded">
                        <input type="checkbox" className="rounded h-3 w-3" />
                        <div className="flex-1">
                          <p className="text-xs font-medium">{task.text}</p>
                          <p className="text-xs text-font-muted">{task.due}</p>
                        </div>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          task.pri === 'high' ? 'bg-error' :
                          task.pri === 'medium' ? 'bg-warning' : 'bg-success'
                        }`}></div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* タグクラウド */}
                <Card className="p-3">
                  <h3 className="font-semibold text-sm mb-2">タグ</h3>
                  <div className="flex flex-wrap gap-1">
                    {['ホットリード', 'エンタープライズ', '東京', 'SaaS', 'インバウンド', '商談中'].map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs bg-surface-overlay rounded-full hover:bg-primary-subtle hover:text-primary cursor-pointer transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        );
      case 'campaigns':
        return (
          <div className="p-6 space-y-6">
            {/* ヘッダー */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-font-default">メールキャンペーン</h1>
                <p className="text-font-muted text-sm">HTMLメールの作成・配信・分析</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  <Icons.Filter className="h-4 w-4 mr-2" />
                  フィルター
                </Button>
                <Button size="sm">
                  <Icons.Plus className="h-4 w-4 mr-2" />
                  新規作成
                </Button>
              </div>
            </div>

            {/* メインコンテンツ */}
            <div className="grid grid-cols-12 gap-6">
              {/* 左側：エディタ・プレビューエリア */}
              <div className="col-span-8 space-y-4">
                {/* 現在編集中のキャンペーン */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-lg">春のセールキャンペーン（編集中）</CardTitle>
                        <span className="text-sm px-2 py-1 bg-warning-subtle-bg text-warning-subtle-fg rounded-full">
                          下書き
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Icons.Eye className="h-4 w-4 mr-2" />
                          プレビュー
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Icons.TestTube className="h-4 w-4 mr-2" />
                          テスト配信
                        </Button>
                        <Button size="sm">
                          <Icons.Send className="h-4 w-4 mr-2" />
                          配信
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    {/* タブ切り替え */}
                    <div className="flex gap-2 border-b border-border mb-4">
                      <button className="px-4 py-2 text-sm font-medium border-b-2 border-primary text-primary">
                        デザイン
                      </button>
                      <button className="px-4 py-2 text-sm font-medium text-font-muted hover:text-font-default">
                        HTML
                      </button>
                      <button className="px-4 py-2 text-sm font-medium text-font-muted hover:text-font-default">
                        配信設定
                      </button>
                      <button className="px-4 py-2 text-sm font-medium text-font-muted hover:text-font-default">
                        A/Bテスト
                      </button>
                    </div>

                    {/* ビジュアルエディタプレビュー */}
                    <div className="border border-border rounded-lg p-4 bg-surface-overlay">
                      <div className="max-w-md mx-auto">
                        {/* メールヘッダー */}
                        <div className="bg-primary text-primary-foreground p-4 rounded-t-lg">
                          <h2 className="text-lg font-bold">春の特別セール開催！</h2>
                          <p className="text-sm opacity-90">最大50%OFFの特別価格</p>
                        </div>
                        {/* メール本文 */}
                        <div className="bg-white p-4 border-x border-b border-border">
                          <div className="space-y-3">
                            <div className="bg-surface-overlay rounded p-3">
                              <div className="h-32 bg-surface-overlay rounded flex items-center justify-center">
                                <Icons.Image className="h-8 w-8 text-font-muted" />
                              </div>
                            </div>
                            <p className="text-sm">いつもご利用ありがとうございます。</p>
                            <p className="text-sm">春の特別セールを開催いたします。人気商品が最大50%OFFでお求めいただけるチャンスです。</p>
                            <button className="w-full bg-primary text-primary-foreground py-2 rounded text-sm font-medium">
                              セール会場はこちら
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 編集ツールバー */}
                    <div className="flex gap-3 mt-4">
                      <Button variant="outline" size="sm">
                        <Icons.Type className="h-4 w-4 mr-2" />
                        テキスト
                      </Button>
                      <Button variant="outline" size="sm">
                        <Icons.Image className="h-4 w-4 mr-2" />
                        画像
                      </Button>
                      <Button variant="outline" size="sm">
                        <Icons.Square className="h-4 w-4 mr-2" />
                        ボタン
                      </Button>
                      <Button variant="outline" size="sm">
                        <Icons.Columns className="h-4 w-4 mr-2" />
                        カラム
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* キャンペーンパフォーマンス */}
                <Card className="p-3">
                  <h3 className="font-semibold text-sm mb-2">配信済みキャンペーン</h3>
                  <div className="space-y-2">
                    {[
                      { name: 'ウェルカムメール', sent: '2,450', open: '68%', click: '24%', conv: '12%' },
                      { name: '月次ニュースレター', sent: '8,920', open: '42%', click: '8%', conv: '3%' },
                      { name: 'カート放棄リマインド', sent: '892', open: '58%', click: '18%', conv: '15%' },
                    ].map((camp) => (
                      <div key={camp.name} className="p-2 border border-border rounded hover:bg-surface-overlay">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium">{camp.name}</span>
                          <span className="text-xs text-font-muted">{camp.sent}通</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div>
                            <div className="font-bold text-success">{camp.open}</div>
                            <div className="text-font-muted">開封率</div>
                          </div>
                          <div>
                            <div className="font-bold text-primary">{camp.click}</div>
                            <div className="text-font-muted">クリック率</div>
                          </div>
                          <div>
                            <div className="font-bold text-warning-subtle-fg">{camp.conv}</div>
                            <div className="text-font-muted">CV率</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* 右側：設定・テンプレートエリア */}
              <div className="col-span-4 space-y-3">
                {/* A/Bテスト設定 */}
                <Card className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-sm">A/Bテスト</h3>
                    <label className="flex items-center gap-1">
                      <input type="checkbox" className="rounded h-3 w-3" />
                      <span className="text-xs">有効</span>
                    </label>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2 bg-surface-overlay rounded">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium">バリエーションA</span>
                        <span className="text-xs bg-primary-subtle text-primary px-1 rounded">50%</span>
                      </div>
                      <p className="text-xs text-font-muted">件名: 春のセール開催中！</p>
                    </div>
                    <div className="p-2 bg-surface-overlay rounded">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium">バリエーションB</span>
                        <span className="text-xs bg-primary-subtle text-primary px-1 rounded">50%</span>
                      </div>
                      <p className="text-xs text-font-muted">件名: 【最大50%OFF】春の特別セール</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full h-6">
                      <Icons.Plus className="h-3 w-3 mr-1" />
                      バリエーション追加
                    </Button>
                  </div>
                </Card>

                {/* テンプレート */}
                <Card className="p-3">
                  <h3 className="font-semibold text-sm mb-2">テンプレート</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['プロモーション', 'ニュースレター', 'ウェルカム', 'カート放棄'].map((tmpl) => (
                      <div key={tmpl} className="p-2 border border-border rounded text-center hover:bg-surface-overlay cursor-pointer">
                        <div className="h-16 bg-surface-overlay rounded mb-1"></div>
                        <span className="text-xs">{tmpl}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* 配信リスト */}
                <Card className="p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-sm">配信リスト</h3>
                    <Button variant="ghost" size="sm" className="h-5 px-2">
                      編集
                    </Button>
                  </div>
                  <div className="space-y-1">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked className="rounded h-3 w-3" />
                      <span className="text-xs">全顧客（8,245件）</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded h-3 w-3" />
                      <span className="text-xs">VIP顧客（156件）</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded h-3 w-3" />
                      <span className="text-xs">新規登録30日以内（567件）</span>
                    </label>
                  </div>
                </Card>

                {/* 配信スケジュール */}
                <Card className="p-3">
                  <h3 className="font-semibold text-sm mb-2">配信スケジュール</h3>
                  <div className="space-y-2">
                    <div>
                      <label className="text-xs text-font-muted">配信日時</label>
                      <input type="datetime-local" className="w-full text-xs border border-border rounded px-2 py-1" />
                    </div>
                    <div>
                      <label className="text-xs text-font-muted">タイムゾーン</label>
                      <select className="w-full text-xs border border-border rounded px-2 py-1">
                        <option>Asia/Tokyo</option>
                      </select>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        );
      case 'automation':
        return (
          <div className="p-6 space-y-6">
            {/* ヘッダー */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
              <div>
                <h1 className="text-3xl font-bold text-font-default">オートメーション</h1>
                <p className="text-font-muted mt-1">マーケティングプロセスの自動化</p>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-font-muted" />
                  <input
                    type="text"
                    placeholder="オートメーション検索..."
                    className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input-bg focus:border-input-focus-border outline-none text-sm w-64"
                  />
                </div>
                <Button variant="outline">
                  <Icons.Filter className="h-4 w-4 mr-2" />
                  フィルター
                </Button>
                <Button>
                  <Icons.Plus className="h-4 w-4 mr-2" />
                  新しいワークフロー
                </Button>
              </div>
            </div>

            {/* サマリーカード */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-subtle rounded-lg flex items-center justify-center">
                    <Icons.Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">15</p>
                    <p className="text-sm text-font-muted">総ワークフロー数</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success-subtle-bg rounded-lg flex items-center justify-center">
                    <Icons.Play className="h-6 w-6 text-success-subtle-fg" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">11</p>
                    <p className="text-sm text-font-muted">稼働中</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-warning-subtle-bg rounded-lg flex items-center justify-center">
                    <Icons.Pause className="h-6 w-6 text-warning-subtle-fg" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-sm text-font-muted">一時停止中</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-info-subtle-bg rounded-lg flex items-center justify-center">
                    <Icons.Users className="h-6 w-6 text-info-subtle-fg" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">2,840</p>
                    <p className="text-sm text-font-muted">今月の処理数</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* ワークフローリスト */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>ワークフロー一覧</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Icons.BarChart3 className="h-4 w-4 mr-2" />
                      パフォーマンス
                    </Button>
                    <Button variant="outline" size="sm">
                      <Icons.Download className="h-4 w-4 mr-2" />
                      エクスポート
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: 1,
                      name: 'ウェルカムシリーズ',
                      description: '新規登録ユーザー向けのオンボーディング',
                      status: '稼働中',
                      trigger: '新規登録',
                      enrolled: 1245,
                      completed: 867,
                      lastUpdated: '2024/03/15',
                      completionRate: '69.6%'
                    },
                    {
                      id: 2,
                      name: 'カート放棄フォロー',
                      description: 'カート放棄後のリマインドメール',
                      status: '稼働中',
                      trigger: 'カート放棄',
                      enrolled: 892,
                      completed: 456,
                      lastUpdated: '2024/03/14',
                      completionRate: '51.1%'
                    },
                    {
                      id: 3,
                      name: 'リエンゲージメント',
                      description: '非アクティブユーザーの再活性化',
                      status: '稼働中',
                      trigger: '30日間無活動',
                      enrolled: 567,
                      completed: 234,
                      lastUpdated: '2024/03/13',
                      completionRate: '41.3%'
                    },
                    {
                      id: 4,
                      name: '誕生日キャンペーン',
                      description: '誕生日月にクーポン配信',
                      status: '一時停止中',
                      trigger: '誕生日月',
                      enrolled: 0,
                      completed: 0,
                      lastUpdated: '2024/03/10',
                      completionRate: '-'
                    },
                    {
                      id: 5,
                      name: 'VIPユーザー育成',
                      description: '高額購入者向けのスペシャルコンテンツ',
                      status: '稼働中',
                      trigger: '購入金額50万円以上',
                      enrolled: 89,
                      completed: 76,
                      lastUpdated: '2024/03/12',
                      completionRate: '85.4%'
                    }
                  ].map((workflow) => (
                    <div key={workflow.id} className="group p-4 border border-border rounded-lg hover:shadow-md transition-all">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                        {/* ワークフロー情報 */}
                        <div className="lg:col-span-5">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-primary-subtle rounded-lg flex items-center justify-center">
                              <Icons.Zap className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium text-base leading-tight">{workflow.name}</h4>
                              <p className="text-sm text-font-muted mt-1">{workflow.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-xs px-2 py-1 bg-surface-overlay rounded-full text-font-muted">
                                  {workflow.trigger}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  workflow.status === '稼働中' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                                  workflow.status === '一時停止中' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                                  'bg-surface-overlay text-font-muted'
                                }`}>
                                  {workflow.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 登録数 */}
                        <div className="lg:col-span-2 text-center">
                          <div className="text-lg font-bold">{workflow.enrolled.toLocaleString()}</div>
                          <div className="text-xs text-font-muted">登録数</div>
                        </div>

                        {/* 完了数 */}
                        <div className="lg:col-span-2 text-center">
                          <div className="text-lg font-bold">{workflow.completed.toLocaleString()}</div>
                          <div className="text-xs text-font-muted">完了数</div>
                        </div>

                        {/* 完了率 */}
                        <div className="lg:col-span-1 text-center">
                          <div className="text-lg font-bold text-success">{workflow.completionRate}</div>
                          <div className="text-xs text-font-muted">完了率</div>
                        </div>

                        {/* 日付とアクション */}
                        <div className="lg:col-span-2 flex items-center justify-between">
                          <div className="text-sm text-font-muted">{workflow.lastUpdated}</div>
                          <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                            <Button variant="ghost" size="sm">
                              <Icons.Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Icons.BarChart3 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Icons.MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* ワークフロービルダープレビュー */}
            <Card>
              <CardHeader>
                <CardTitle>クイックスタート - ワークフロー作成</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: 'ウェルカムシリーズ',
                      description: '新規登録ユーザー向けのオンボーディング',
                      icon: Icons.UserPlus,
                      color: 'bg-primary-subtle'
                    },
                    {
                      title: 'カート放棄フォロー',
                      description: 'カート放棄後のリマインドメール',
                      icon: Icons.ShoppingCart,
                      color: 'bg-warning-subtle-bg'
                    },
                    {
                      title: 'リエンゲージメント',
                      description: '非アクティブユーザーの再活性化',
                      icon: Icons.RefreshCw,
                      color: 'bg-info-subtle-bg'
                    }
                  ].map((template, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 ${template.color} rounded-lg flex items-center justify-center`}>
                          <template.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{template.title}</h4>
                          <p className="text-xs text-font-muted mt-1">{template.description}</p>
                          <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                            テンプレートを使用 <Icons.ArrowRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 'segments':
        return (
          <div className="p-6 space-y-6">
            {/* ヘッダー */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
              <div>
                <h1 className="text-3xl font-bold text-font-default">セグメント</h1>
                <p className="text-font-muted mt-1">顧客セグメントの作成と管理</p>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-font-muted" />
                  <input
                    type="text"
                    placeholder="セグメント検索..."
                    className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input-bg focus:border-input-focus-border outline-none text-sm w-64"
                  />
                </div>
                <Button variant="outline">
                  <Icons.Filter className="h-4 w-4 mr-2" />
                  フィルター
                </Button>
                <Button>
                  <Icons.Plus className="h-4 w-4 mr-2" />
                  新しいセグメント
                </Button>
              </div>
            </div>

            {/* サマリーカード */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-subtle rounded-lg flex items-center justify-center">
                    <Icons.Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">18</p>
                    <p className="text-sm text-font-muted">総セグメント数</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-success-subtle-bg rounded-lg flex items-center justify-center">
                    <Icons.Play className="h-6 w-6 text-success-subtle-fg" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">14</p>
                    <p className="text-sm text-font-muted">アクティブ</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-info-subtle-bg rounded-lg flex items-center justify-center">
                    <Icons.Users className="h-6 w-6 text-info-subtle-fg" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">8,420</p>
                    <p className="text-sm text-font-muted">セグメント対象者</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-warning-subtle-bg rounded-lg flex items-center justify-center">
                    <Icons.RefreshCw className="h-6 w-6 text-warning-subtle-fg" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">6</p>
                    <p className="text-sm text-font-muted">動的セグメント</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* セグメントリスト */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>セグメント一覧</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Icons.BarChart3 className="h-4 w-4 mr-2" />
                      パフォーマンス
                    </Button>
                    <Button variant="outline" size="sm">
                      <Icons.Download className="h-4 w-4 mr-2" />
                      エクスポート
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: 1,
                      name: 'VIPカスタマー',
                      description: '過去12ヶ月間の購入金額が50万円以上',
                      type: '動的',
                      count: 156,
                      growth: '+12',
                      lastUpdated: '2024/03/15',
                      engagement: '高',
                      conversionRate: '24.5%'
                    },
                    {
                      id: 2,
                      name: 'アクティブユーザー',
                      description: '過去30日間にログインしたユーザー',
                      type: '動的',
                      count: 3240,
                      growth: '+245',
                      lastUpdated: '2024/03/15',
                      engagement: '高',
                      conversionRate: '12.8%'
                    },
                    {
                      id: 3,
                      name: '新規登録者（30日以内）',
                      description: '過去30日間に新規登録したユーザー',
                      type: '動的',
                      count: 567,
                      growth: '+89',
                      lastUpdated: '2024/03/15',
                      engagement: '中',
                      conversionRate: '8.2%'
                    },
                    {
                      id: 4,
                      name: 'カート放棄ユーザー',
                      description: 'カートに商品を追加後購入していない',
                      type: '動的',
                      count: 892,
                      growth: '+34',
                      lastUpdated: '2024/03/14',
                      engagement: '低',
                      conversionRate: '15.6%'
                    },
                    {
                      id: 5,
                      name: '東京エリア顧客',
                      description: '東京都在住の顧客',
                      type: '静的',
                      count: 1847,
                      growth: '+23',
                      lastUpdated: '2024/03/12',
                      engagement: '中',
                      conversionRate: '11.3%'
                    },
                    {
                      id: 6,
                      name: '非アクティブユーザー',
                      description: '過去90日間活動していないユーザー',
                      type: '動的',
                      count: 1659,
                      growth: '-78',
                      lastUpdated: '2024/03/15',
                      engagement: '低',
                      conversionRate: '3.1%'
                    }
                  ].map((segment) => (
                    <div key={segment.id} className="group p-4 border border-border rounded-lg hover:shadow-md transition-all">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                        {/* セグメント情報 */}
                        <div className="lg:col-span-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-primary-subtle rounded-lg flex items-center justify-center">
                              <Icons.Target className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium text-base leading-tight">{segment.name}</h4>
                              <p className="text-sm text-font-muted mt-1">{segment.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  segment.type === '動的' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                                  'bg-info-subtle-bg text-info-subtle-fg'
                                }`}>
                                  {segment.type}
                                </span>
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  segment.engagement === '高' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                                  segment.engagement === '中' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                                  'bg-error-subtle-bg text-error-subtle-fg'
                                }`}>
                                  エンゲージメント{segment.engagement}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 対象者数 */}
                        <div className="lg:col-span-2 text-center">
                          <div className="text-lg font-bold">{segment.count.toLocaleString()}</div>
                          <div className="text-xs text-font-muted">対象者数</div>
                        </div>

                        {/* 増減 */}
                        <div className="lg:col-span-2 text-center">
                          <div className={`text-lg font-bold ${
                            segment.growth.startsWith('+') ? 'text-success' :
                            segment.growth.startsWith('-') ? 'text-error' :
                            'text-font-muted'
                          }`}>
                            {segment.growth}
                          </div>
                          <div className="text-xs text-font-muted">先週比</div>
                        </div>

                        {/* コンバージョン率 */}
                        <div className="lg:col-span-2 text-center">
                          <div className="text-lg font-bold text-primary">{segment.conversionRate}</div>
                          <div className="text-xs text-font-muted">コンバージョン率</div>
                        </div>

                        {/* 日付とアクション */}
                        <div className="lg:col-span-2 flex items-center justify-between">
                          <div className="text-sm text-font-muted">{segment.lastUpdated}</div>
                          <div className="opacity-0 group-hover:opacity-100 flex gap-1 transition-opacity">
                            <Button variant="ghost" size="sm">
                              <Icons.Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Icons.Send className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Icons.MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* セグメント作成テンプレート */}
            <Card>
              <CardHeader>
                <CardTitle>クイックスタート - セグメント作成</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      title: '高価値顧客',
                      description: '購入金額の多い顧客をターゲット',
                      icon: Icons.TrendingUp,
                      color: 'bg-primary-subtle',
                      criteria: '購入金額 > 30万円'
                    },
                    {
                      title: '新規ユーザー',
                      description: '最近登録したユーザー',
                      icon: Icons.UserPlus,
                      color: 'bg-success-subtle-bg',
                      criteria: '登録日 < 30日'
                    },
                    {
                      title: 'エンゲージユーザー',
                      description: 'アクティブなユーザー',
                      icon: Icons.Activity,
                      color: 'bg-info-subtle-bg',
                      criteria: 'ログイン < 7日'
                    },
                    {
                      title: '地域別セグメント',
                      description: '特定地域の顧客',
                      icon: Icons.MapPin,
                      color: 'bg-warning-subtle-bg',
                      criteria: '居住地域 = 指定'
                    },
                    {
                      title: '行動ベース',
                      description: '特定の行動をした顧客',
                      icon: Icons.MousePointer,
                      color: 'bg-error-subtle-bg',
                      criteria: 'ページ閲覧 > 10回'
                    },
                    {
                      title: 'カスタム条件',
                      description: '独自の条件でセグメント',
                      icon: Icons.Settings,
                      color: 'bg-surface-overlay',
                      criteria: '複数条件の組み合わせ'
                    }
                  ].map((template, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 ${template.color} rounded-lg flex items-center justify-center`}>
                          <template.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{template.title}</h4>
                          <p className="text-xs text-font-muted mt-1">{template.description}</p>
                          <p className="text-xs text-primary mt-1">{template.criteria}</p>
                          <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                            テンプレートを使用 <Icons.ArrowRight className="h-3 w-3 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 'products':
        return (
          <div className="p-6 space-y-8">
            {/* シンプルなヘッダー */}
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
              <div>
                <h1 className="text-3xl font-bold text-font-default">商品管理</h1>
                <p className="text-font-muted mt-1">在庫と商品の管理</p>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-font-muted" />
                  <input
                    type="text"
                    placeholder="商品検索..."
                    className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input-bg focus:border-input-focus-border outline-none text-sm w-64"
                  />
                </div>
                <Button variant="outline">
                  <Icons.Filter className="h-4 w-4 mr-2" />
                  フィルター
                </Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  商品登録
                </Button>
              </div>
            </div>

            {/* 商品グリッド */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {productData.map((product) => (
                <div key={product.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow group">
                  {/* 商品画像プレースホルダー */}
                  <div className="w-full h-40 bg-surface-overlay rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                    <Package className="h-12 w-12 text-font-muted" />
                    <div className={`absolute top-3 right-3 px-2 py-1 text-xs rounded-full ${
                      product.status === '在庫あり' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                      product.status === '在庫少' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                      'bg-error-subtle-bg text-error-subtle-fg'
                    }`}>
                      {product.status}
                    </div>
                  </div>

                  {/* 商品情報 */}
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-base leading-tight">{product.name}</h4>
                      <p className="text-sm text-font-muted">{product.category}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">{product.price}</span>
                      <span className="text-sm text-font-muted">#{product.id.toString().padStart(3, '0')}</span>
                    </div>

                    {/* 在庫情報 */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-font-muted">在庫</span>
                        <span className={`font-medium ${
                          product.stock > 20 ? 'text-success' :
                          product.stock > 5 ? 'text-warning' :
                          'text-error'
                        }`}>
                          {product.stock} 個
                        </span>
                      </div>
                      <div className="w-full bg-surface-overlay rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${
                            product.stock > 20 ? 'bg-success' :
                            product.stock > 5 ? 'bg-warning' :
                            'bg-error'
                          }`}
                          style={{ width: `${Math.min((product.stock / 50) * 100, 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* アクションボタン */}
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity pt-2">
                      <Button variant="ghost" size="sm" className="flex-1">
                        <Icons.Eye className="h-4 w-4 mr-1" />
                        詳細
                      </Button>
                      <Button variant="ghost" size="sm" className="flex-1">
                        <Icons.Edit className="h-4 w-4 mr-1" />
                        編集
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Icons.MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ページネーション */}
            <div className="flex justify-between items-center pt-4 border-t border-border">
              <p className="text-sm text-font-muted">{productData.length}商品を表示中</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  さらに読み込む
                </Button>
                <Button variant="ghost" size="sm">
                  <Icons.ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        );
      case 'documents':
        return (
          <div className="p-6 space-y-6">
            {/* ブレッドクラム付きヘッダー */}
            <div className="space-y-4">
              <nav className="flex items-center space-x-2 text-sm text-font-muted">
                <span>ホーム</span>
                <Icons.ChevronRight className="h-4 w-4" />
                <span>プロジェクト</span>
                <Icons.ChevronRight className="h-4 w-4" />
                <span className="text-font-default font-medium">マーケティング資料</span>
              </nav>
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
                <div>
                  <h2 className="text-3xl font-bold">ドキュメント ライブラリ</h2>
                  <p className="text-font-muted mt-1">チーム共有ファイルとプロジェクト資料を管理</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <div className="relative">
                    <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-font-muted" />
                    <input
                      type="text"
                      placeholder="ファイル検索..."
                      className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input-bg focus:border-input-focus-border outline-none"
                    />
                  </div>
                  <Button variant="outline">
                    <Icons.Filter className="h-4 w-4 mr-2" />
                    フィルター
                  </Button>
                  <Button variant="secondary">
                    <Icons.FolderPlus className="h-4 w-4 mr-2" />
                    新規フォルダ
                  </Button>
                  <Button>
                    <Icons.Upload className="h-4 w-4 mr-2" />
                    ファイルアップロード
                  </Button>
                </div>
              </div>
            </div>

            {/* クイックアクション・ファイルタイプフィルター */}
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" className="bg-primary-subtle hover:bg-primary-subtle-hover text-primary-subtle-foreground">
                <Icons.FileText className="h-4 w-4 mr-2" />
                すべて
              </Button>
              <Button variant="ghost" size="sm">
                <Icons.Image className="h-4 w-4 mr-2" />
                画像
              </Button>
              <Button variant="ghost" size="sm">
                <Icons.Video className="h-4 w-4 mr-2" />
                動画
              </Button>
              <Button variant="ghost" size="sm">
                <Icons.FileSpreadsheet className="h-4 w-4 mr-2" />
                スプレッドシート
              </Button>
              <Button variant="ghost" size="sm">
                <Icons.FileText className="h-4 w-4 mr-2" />
                プレゼン
              </Button>
              <Button variant="ghost" size="sm">
                <Icons.Archive className="h-4 w-4 mr-2" />
                アーカイブ
              </Button>
            </div>

            {/* フォルダ・ファイル統計 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatsCard
                title="総ファイル数"
                value="1,247"
                description="全ドキュメント"
                icon={Icons.FileText}
              />
              <StatsCard
                title="ストレージ使用量"
                value="8.4 GB"
                description="50 GB中"
                icon={Icons.HardDrive}
              />
              <StatsCard
                title="共有ファイル"
                value="156"
                description="チーム共有中"
                icon={Icons.Share2}
              />
              <StatsCard
                title="最近更新"
                value="23"
                description="過去7日間"
                icon={Icons.Clock}
              />
            </div>

            {/* フォルダ階層とファイル一覧 */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* フォルダツリー */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>フォルダ</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { name: 'プロジェクト資料', icon: Icons.Folder, count: 45, level: 0 },
                        { name: 'マーケティング', icon: Icons.FolderOpen, count: 32, level: 1 },
                        { name: 'デザイン', icon: Icons.Folder, count: 28, level: 1 },
                        { name: 'UI/UX', icon: Icons.Folder, count: 15, level: 2 },
                        { name: '技術仕様書', icon: Icons.Folder, count: 67, level: 0 },
                        { name: 'API', icon: Icons.Folder, count: 23, level: 1 },
                        { name: 'データベース', icon: Icons.Folder, count: 18, level: 1 },
                        { name: '運用マニュアル', icon: Icons.Folder, count: 34, level: 0 },
                      ].map((folder, index) => (
                        <div
                          key={index}
                          className={`flex items-center gap-2 p-2 hover:bg-surface-overlay rounded cursor-pointer ${
                            folder.level > 0 ? `ml-${folder.level * 4}` : ''
                          }`}
                        >
                          <folder.icon className="h-4 w-4 text-primary" />
                          <span className="text-sm flex-1">{folder.name}</span>
                          <span className="text-xs text-font-muted">{folder.count}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* ファイル一覧 */}
              <div className="lg:col-span-3">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>最近のファイル</CardTitle>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Icons.Grid3X3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Icons.List className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        {
                          name: 'プロジェクト企画書_v3.pdf',
                          type: 'PDF',
                          size: '2.4 MB',
                          modified: '2時間前',
                          author: '田中太郎',
                          status: 'shared',
                          icon: Icons.FileText,
                        },
                        {
                          name: 'UIデザインガイド.figma',
                          type: 'Figma',
                          size: '15.2 MB',
                          modified: '5時間前',
                          author: '佐藤花子',
                          status: 'private',
                          icon: Icons.Palette,
                        },
                        {
                          name: 'API仕様書.md',
                          type: 'Markdown',
                          size: '456 KB',
                          modified: '1日前',
                          author: '鈴木一郎',
                          status: 'shared',
                          icon: Icons.Code,
                        },
                        {
                          name: 'ユーザーインタビュー結果.xlsx',
                          type: 'Excel',
                          size: '3.8 MB',
                          modified: '2日前',
                          author: '高橋美咲',
                          status: 'review',
                          icon: Icons.Table,
                        },
                        {
                          name: 'プレゼンテーション資料.pptx',
                          type: 'PowerPoint',
                          size: '12.1 MB',
                          modified: '3日前',
                          author: '渡辺健二',
                          status: 'shared',
                          icon: Icons.Presentation,
                        },
                      ].map((file, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 hover:bg-surface-overlay rounded-lg group">
                          <file.icon className="h-8 w-8 text-primary" />
                          <div className="flex-1">
                            <p className="font-medium text-sm">{file.name}</p>
                            <p className="text-xs text-font-muted">
                              {file.type} • {file.size} • {file.author} • {file.modified}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              file.status === 'shared' ? 'bg-info-subtle-bg text-info-subtle-fg' :
                              file.status === 'review' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                              'bg-surface-overlay text-font-muted'
                            }`}>
                              {file.status === 'shared' ? '共有中' :
                               file.status === 'review' ? 'レビュー中' : 'プライベート'}
                            </span>
                            <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                              <Button variant="ghost" size="sm">
                                <Icons.Download className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Icons.Share2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Icons.MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* アクティビティとクイックアクセス */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>最近のアクティビティ</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        action: 'アップロード',
                        file: 'プロジェクト企画書_v3.pdf',
                        user: '田中太郎',
                        time: '2時間前',
                        icon: Icons.Upload,
                        type: 'upload',
                      },
                      {
                        action: '編集',
                        file: 'API仕様書.md',
                        user: '鈴木一郎',
                        time: '4時間前',
                        icon: Icons.Edit,
                        type: 'edit',
                      },
                      {
                        action: '共有',
                        file: 'UIデザインガイド.figma',
                        user: '佐藤花子',
                        time: '6時間前',
                        icon: Icons.Share2,
                        type: 'share',
                      },
                      {
                        action: 'コメント',
                        file: 'ユーザーインタビュー結果.xlsx',
                        user: '高橋美咲',
                        time: '1日前',
                        icon: Icons.MessageSquare,
                        type: 'comment',
                      },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          activity.type === 'upload' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                          activity.type === 'edit' ? 'bg-info-subtle-bg text-info-subtle-fg' :
                          activity.type === 'share' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                          'bg-primary-subtle-bg text-primary-subtle-fg'
                        }`}>
                          <activity.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm">
                            <span className="font-medium">{activity.user}</span>が
                            <span className="font-medium text-primary mx-1">{activity.file}</span>を
                            {activity.action}しました
                          </p>
                          <p className="text-xs text-font-muted">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>クイックアクセス</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'テンプレート', icon: Icons.Layout, count: 12 },
                      { name: 'お気に入り', icon: Icons.Star, count: 8 },
                      { name: '最近使用', icon: Icons.Clock, count: 15 },
                      { name: 'ゴミ箱', icon: Icons.Trash2, count: 3 },
                      { name: '共有フォルダ', icon: Icons.Users, count: 24 },
                      { name: 'タグ付き', icon: Icons.Tag, count: 18 },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center p-4 bg-surface-overlay hover:bg-primary-subtle-bg rounded-lg cursor-pointer transition-colors group"
                      >
                        <item.icon className="h-8 w-8 text-primary group-hover:text-primary-subtle-fg mb-2" />
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-xs text-font-muted">{item.count}件</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="p-6 space-y-6">
            {/* カスタマイズ可能なダッシュボードヘッダー */}
            <div className="bg-gradient-to-r from-primary-subtle to-info-subtle-bg rounded-xl p-6 border border-primary-subtle-hover">
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-primary rounded-lg">
                      <Icons.BarChart3 className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">自動レポート システム</h2>
                      <p className="text-font-muted">AIによる自動生成 & カスタムレポート作成</p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-success rounded-full"></div>
                      <span>8 件実行中</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-warning rounded-full"></div>
                      <span>2 件待機中</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-error rounded-full"></div>
                      <span>1 件エラー</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" className="bg-white/50">
                    <Icons.Zap className="h-4 w-4 mr-2" />
                    AIレポート生成
                  </Button>
                  <Button variant="secondary">
                    <Icons.Settings className="h-4 w-4 mr-2" />
                    スケジュール設定
                  </Button>
                  <Button>
                    <Icons.Plus className="h-4 w-4 mr-2" />
                    カスタムレポート作成
                  </Button>
                </div>
              </div>
            </div>

            {/* リアルタイム実行状況 */}
            <div className="bg-surface-overlay rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Icons.Activity className="h-5 w-5 text-primary" />
                  リアルタイム実行状況
                </h3>
                <div className="flex items-center gap-2 text-sm text-font-muted">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span>Live</span>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '週次売上レポート', progress: 85, status: '実行中', eta: '2分' },
                  { name: 'ユーザー行動分析', progress: 42, status: '実行中', eta: '5分' },
                  { name: '在庫最適化レポート', progress: 100, status: '完了', eta: '-' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-4 h-4">
                      {item.status === '完了' ? (
                        <Icons.CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Icons.Clock className="h-4 w-4 text-info animate-spin" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-xs text-font-muted">{item.progress}%</span>
                      </div>
                      <div className="w-full bg-surface-default rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            item.status === '完了' ? 'bg-success' : 'bg-primary'
                          }`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-xs text-font-muted w-12">{item.eta}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* レポート統計 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatsCard
                title="月次レポート"
                value="48"
                description="今月生成済み"
                icon={Icons.FileText}
                trend={{ value: 12.5, isPositive: true }}
              />
              <StatsCard
                title="自動化率"
                value="76%"
                description="自動生成率"
                icon={Icons.Bot}
                trend={{ value: 5.2, isPositive: true }}
              />
              <StatsCard
                title="平均実行時間"
                value="3.2分"
                description="レポート生成時間"
                icon={Icons.Clock}
                trend={{ value: 8.1, isPositive: false }}
              />
              <StatsCard
                title="エラー率"
                value="0.8%"
                description="生成失敗率"
                icon={Icons.AlertTriangle}
                trend={{ value: 2.1, isPositive: false }}
              />
            </div>

            {/* レポートテンプレートとスケジュール */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>レポートテンプレート</CardTitle>
                    <Button variant="ghost" size="sm">
                      <Icons.Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: '月次売上サマリー',
                        description: '月間売上、利益、KPIのサマリーレポート',
                        category: '売上',
                        frequency: '月次',
                        lastRun: '2024-01-15',
                        status: 'active',
                        color: 'success',
                      },
                      {
                        name: 'ユーザー行動分析',
                        description: 'ユーザーの行動パターンと離脱要因分析',
                        category: 'ユーザー',
                        frequency: '週次',
                        lastRun: '2024-01-14',
                        status: 'active',
                        color: 'info',
                      },
                      {
                        name: '在庫レポート',
                        description: '在庫状況と補充推奨アイテム',
                        category: '在庫',
                        frequency: '日次',
                        lastRun: '2024-01-15',
                        status: 'warning',
                        color: 'warning',
                      },
                      {
                        name: 'セキュリティ監査',
                        description: 'システムセキュリティとアクセスログ',
                        category: 'セキュリティ',
                        frequency: '週次',
                        lastRun: '2024-01-10',
                        status: 'error',
                        color: 'error',
                      },
                    ].map((template, index) => (
                      <div key={index} className="border border-border rounded-lg p-4 hover:bg-surface-overlay transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-medium text-sm">{template.name}</h4>
                            <p className="text-xs text-font-muted mt-1">{template.description}</p>
                          </div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            template.status === 'active' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                            template.status === 'warning' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                            template.status === 'error' ? 'bg-error-subtle-bg text-error-subtle-fg' :
                            'bg-surface-overlay text-font-muted'
                          }`}>
                            {template.status === 'active' ? 'アクティブ' :
                             template.status === 'warning' ? '要注意' :
                             template.status === 'error' ? 'エラー' : '停止中'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-font-muted">
                          <span>{template.category} • {template.frequency}</span>
                          <span>最終実行: {template.lastRun}</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button variant="ghost" size="sm">
                            <Icons.Play className="h-3 w-3 mr-1" />
                            実行
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Icons.Settings className="h-3 w-3 mr-1" />
                            設定
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Icons.Download className="h-3 w-3 mr-1" />
                            ダウンロード
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>実行スケジュール</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-font-muted mb-4">今後のレポート実行予定</div>
                    {[
                      {
                        time: '09:00',
                        date: '今日',
                        name: '在庫レポート',
                        type: '日次',
                        estimated: '2分',
                      },
                      {
                        time: '18:00',
                        date: '今日',
                        name: 'ユーザー行動分析',
                        type: '週次',
                        estimated: '8分',
                      },
                      {
                        time: '23:00',
                        date: '今日',
                        name: 'システムバックアップ',
                        type: '日次',
                        estimated: '15分',
                      },
                      {
                        time: '08:00',
                        date: '明日',
                        name: '月次売上サマリー',
                        type: '月次',
                        estimated: '5分',
                      },
                      {
                        time: '10:00',
                        date: '明日',
                        name: 'セキュリティ監査',
                        type: '週次',
                        estimated: '12分',
                      },
                    ].map((schedule, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-surface-overlay rounded-lg">
                        <div className="text-center">
                          <div className="text-sm font-medium">{schedule.time}</div>
                          <div className="text-xs text-font-muted">{schedule.date}</div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{schedule.name}</p>
                          <p className="text-xs text-font-muted">{schedule.type} • 推定{schedule.estimated}</p>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Icons.Pause className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Icons.Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* レポート履歴と詳細分析 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>最近の実行履歴</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <DataTable
                      title=""
                      data={[
                        {
                          id: 1,
                          name: '月次売上サマリー',
                          category: '売上',
                          executed: '2024-01-15 08:00',
                          duration: '4分32秒',
                          status: '成功',
                          size: '2.4MB',
                        },
                        {
                          id: 2,
                          name: 'ユーザー行動分析',
                          category: 'ユーザー',
                          executed: '2024-01-14 18:00',
                          duration: '7分18秒',
                          status: '成功',
                          size: '5.1MB',
                        },
                        {
                          id: 3,
                          name: '在庫レポート',
                          category: '在庫',
                          executed: '2024-01-14 09:00',
                          duration: '2分05秒',
                          status: '警告',
                          size: '1.8MB',
                        },
                        {
                          id: 4,
                          name: 'セキュリティ監査',
                          category: 'セキュリティ',
                          executed: '2024-01-10 10:00',
                          duration: '-',
                          status: 'エラー',
                          size: '-',
                        },
                      ]}
                      columns={[
                        { key: 'name', header: 'レポート名' },
                        { key: 'category', header: 'カテゴリ' },
                        { key: 'executed', header: '実行日時' },
                        { key: 'duration', header: '実行時間' },
                        {
                          key: 'status',
                          header: 'ステータス',
                          render: (value) => (
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              value === '成功' ? 'bg-success-subtle-bg text-success-subtle-fg' :
                              value === '警告' ? 'bg-warning-subtle-bg text-warning-subtle-fg' :
                              value === 'エラー' ? 'bg-error-subtle-bg text-error-subtle-fg' :
                              'bg-surface-overlay text-font-muted'
                            }`}>
                              {value}
                            </span>
                          ),
                        },
                        { key: 'size', header: 'ファイルサイズ' },
                        {
                          key: 'actions',
                          header: 'アクション',
                          render: (_, row) => (
                            <div className="flex gap-1">
                              <Button variant="ghost" size="sm">
                                <Icons.Download className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Icons.Eye className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Icons.Share2 className="h-3 w-3" />
                              </Button>
                            </div>
                          ),
                        },
                      ]}
                      pageSize={4}
                    />
                  </CardContent>
                </Card>
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>パフォーマンス分析</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2">実行時間トレンド</h4>
                        <div className="space-y-2">
                          {[
                            { name: '月次売上', time: 4.5, change: -0.3 },
                            { name: 'ユーザー分析', time: 7.2, change: 1.1 },
                            { name: '在庫レポート', time: 2.1, change: -0.2 },
                            { name: 'セキュリティ', time: 12.0, change: 3.5 },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between text-xs">
                              <span className="text-font-muted">{item.name}</span>
                              <div className="flex items-center gap-2">
                                <span>{item.time}分</span>
                                <span className={`${item.change > 0 ? 'text-warning' : 'text-success'}`}>
                                  {item.change > 0 ? '+' : ''}{item.change}分
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2">成功率（7日間）</h4>
                        <div className="space-y-2">
                          {[
                            { name: '月次売上', rate: 100 },
                            { name: 'ユーザー分析', rate: 95 },
                            { name: '在庫レポート', rate: 88 },
                            { name: 'セキュリティ', rate: 72 },
                          ].map((item, index) => (
                            <div key={index} className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span className="text-font-muted">{item.name}</span>
                                <span>{item.rate}%</span>
                              </div>
                              <div className="w-full bg-surface-overlay rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${
                                    item.rate >= 95 ? 'bg-success' :
                                    item.rate >= 80 ? 'bg-warning' : 'bg-error'
                                  }`}
                                  style={{ width: `${item.rate}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="p-6 space-y-6">
            {/* 統計カード */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="総売上"
                value="¥2,345,678"
                description="今月の売上高"
                icon={DollarSign}
                trend={{ value: 12.5, isPositive: true }}
              />
              <StatsCard
                title="新規ユーザー"
                value="1,234"
                description="今月の新規登録"
                icon={Users}
                trend={{ value: 18.2, isPositive: true }}
              />
              <StatsCard
                title="注文数"
                value="456"
                description="今月の注文総数"
                icon={ShoppingCart}
                trend={{ value: 5.4, isPositive: false }}
              />
              <StatsCard
                title="成長率"
                value="+23.5%"
                description="前年同月比"
                icon={TrendingUp}
                trend={{ value: 23.5, isPositive: true }}
              />
            </div>

            {/* チャート */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard
                title="月別売上推移"
                description="過去6ヶ月の売上とユーザー数の推移"
                data={chartData}
                type="line"
                dataKeys={[
                  { key: 'sales', color: 'var(--chart-1)', name: '売上' },
                  { key: 'users', color: 'var(--chart-2)', name: 'ユーザー' },
                ]}
              />
              <ChartCard
                title="曜日別注文数"
                description="今週の曜日別注文数"
                data={barChartData}
                type="bar"
                dataKeys={[
                  { key: 'orders', color: 'var(--chart-3)', name: '注文数' },
                ]}
              />
            </div>

            {/* その他の統計 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="在庫商品"
                value="892"
                description="現在の在庫数"
                icon={Package}
              />
              <StatsCard
                title="アクティブユーザー"
                value="5,432"
                description="30日間のアクティブユーザー"
                icon={UserCheck}
              />
              <StatsCard
                title="サーバー稼働率"
                value="99.9%"
                description="今月の稼働率"
                icon={Activity}
              />
              <StatsCard
                title="決済成功率"
                value="97.2%"
                description="今月の成功率"
                icon={CreditCard}
              />
            </div>

            {/* タブサンプルと通知 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TabExample />
              <NotificationBadge />
            </div>

            {/* アクティビティフィードとクイックアクション */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <ActivityFeed />
              </div>
              <div>
                <QuickActions />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-background">
        <Sidebar onMenuClick={setActiveSection} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title={
            activeSection === 'dashboard' ? 'ダッシュボード' :
            activeSection === 'users' ? 'ユーザー管理' :
            activeSection === 'analytics' ? 'アナリティクス' :
            activeSection === 'documents' ? 'ドキュメント管理' :
            activeSection === 'reports' ? 'レポート' :
            activeSection === 'settings' ? 'テーマ設定' :
            activeSection === 'products' ? '商品管理' :
            'ダッシュボード'
          } />
          <main className="flex-1 overflow-y-auto">
            {renderContent()}
          </main>
        </div>
      </div>
      <FloatingThemePanel />
    </ThemeProvider>
  );
}

export default App
