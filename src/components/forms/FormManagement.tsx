/**
 * フォーム管理コンポーネント
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type ColumnDef } from '@tanstack/react-table';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { DataTable } from '@/components/common/DataTable';
import {
  Download,
  Plus,
  Search,
  Filter,
  Users,
  TrendingUp,
  MoreHorizontal,
  Eye,
  Globe,
  CheckCircle,
  PauseCircle,
  AlertTriangle,
} from 'lucide-react';

// フォームデータの型定義
export interface Form {
  id: string;
  name: string;
  type: 'contact' | 'registration' | 'survey' | 'feedback' | 'lead-generation';
  status: 'active' | 'inactive' | 'draft';
  views: number;
  submissions: number;
  conversionRate: number;
  createdAt: string;
  lastModified: string;
  url: string;
}

function formatNumber(num: number): string {
  return num.toLocaleString();
}

function formatRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return cn(tokens.feedback.success.surface, tokens.feedback.success.text);
    case 'inactive': return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
    case 'draft': return cn(tokens.feedback.warning.surface, tokens.feedback.warning.text);
    default: return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'active': return '公開中';
    case 'inactive': return '非公開';
    case 'draft': return '下書き';
    default: return status;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'active': return CheckCircle;
    case 'inactive': return PauseCircle;
    case 'draft': return AlertTriangle;
    default: return Clock;
  }
};

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'contact': return 'お問い合わせ';
    case 'registration': return '登録フォーム';
    case 'survey': return 'アンケート';
    case 'feedback': return 'フィードバック';
    case 'lead-generation': return 'リード獲得';
    default: return type;
  }
};

const getTypeBadgeVariant = (type: string) => {
  switch (type) {
    case 'contact': return 'default';
    case 'registration': return 'success';
    case 'survey': return 'info';
    case 'feedback': return 'warning';
    case 'lead-generation': return 'secondary';
    default: return 'default';
  }
};

// サンプルデータ
const sampleForms: Form[] = [
  {
    id: '1',
    name: 'お問い合わせフォーム',
    type: 'contact',
    status: 'active',
    views: 5420,
    submissions: 487,
    conversionRate: 8.98,
    createdAt: '2024-01-10',
    lastModified: '2024-01-20',
    url: '/contact',
  },
  {
    id: '2',
    name: '無料トライアル登録',
    type: 'registration',
    status: 'active',
    views: 12800,
    submissions: 1840,
    conversionRate: 14.38,
    createdAt: '2024-01-05',
    lastModified: '2024-01-18',
    url: '/trial-signup',
  },
  {
    id: '3',
    name: '顧客満足度調査',
    type: 'survey',
    status: 'active',
    views: 3200,
    submissions: 728,
    conversionRate: 22.75,
    createdAt: '2024-01-15',
    lastModified: '2024-01-22',
    url: '/customer-survey',
  },
  {
    id: '4',
    name: 'ニュースレター登録',
    type: 'lead-generation',
    status: 'active',
    views: 8900,
    submissions: 623,
    conversionRate: 7.00,
    createdAt: '2024-01-08',
    lastModified: '2024-01-19',
    url: '/newsletter',
  },
  {
    id: '5',
    name: 'イベント参加申込み',
    type: 'registration',
    status: 'draft',
    views: 0,
    submissions: 0,
    conversionRate: 0,
    createdAt: '2024-01-22',
    lastModified: '2024-01-23',
    url: '/event-registration',
  },
];

// テーブルカラム定義
const formColumns: ColumnDef<Form>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <input
        type="checkbox"
        className="rounded"
        checked={table.getIsAllPageRowsSelected()}
        onChange={(value) => table.toggleAllPageRowsSelected(!!value.target.checked)}
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        className="rounded"
        checked={row.getIsSelected()}
        onChange={(value) => row.toggleSelected(!!value.target.checked)}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: 'フォーム情報',
    cell: ({ row }) => (
      <div>
        <div className={cn("font-medium", tokens.content.text.primary)}>{row.original.name}</div>
        <div className={cn("text-sm flex items-center gap-2", tokens.content.text.secondary)}>
          <Globe className="w-3 h-3" />
          {row.original.url}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'type',
    header: 'タイプ',
    cell: ({ row }) => (
      <Badge size="small" variant={getTypeBadgeVariant(row.original.type) as any}>
        {getTypeLabel(row.original.type)}
      </Badge>
    ),
  },
  {
    accessorKey: 'status',
    header: 'ステータス',
    cell: ({ row }) => {
      const status = row.original.status;
      const StatusIcon = getStatusIcon(status);
      return (
        <span className={cn(
          "inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md",
          getStatusColor(status)
        )}>
          <StatusIcon className="w-3 h-3" />
          {getStatusLabel(status)}
        </span>
      );
    },
  },
  {
    accessorKey: 'views',
    header: '表示数',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Eye className="w-4 h-4 text-gray-400" />
        <span className={cn("font-medium", tokens.content.text.primary)}>
          {formatNumber(row.original.views)}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'submissions',
    header: '送信数',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Users className="w-4 h-4 text-gray-400" />
        <span className={cn("font-medium", tokens.content.text.primary)}>
          {formatNumber(row.original.submissions)}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'conversionRate',
    header: 'コンバージョン率',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <TrendingUp className={cn(
          "w-4 h-4", 
          row.original.conversionRate > 10 ? "text-green-500" : "text-gray-400"
        )} />
        <span className={cn(
          "font-medium",
          row.original.conversionRate > 10 ? "text-green-600" : tokens.content.text.primary
        )}>
          {row.original.conversionRate > 0 ? formatRate(row.original.conversionRate) : '-'}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'lastModified',
    header: '最終更新',
    cell: ({ row }) => (
      <span className={tokens.content.text.secondary}>
        {new Date(row.original.lastModified).toLocaleDateString('ja-JP', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })}
      </span>
    ),
  },
  {
    id: 'actions',
    header: 'アクション',
    cell: ({ row }) => (
      <div className="text-right">
        <button className={cn("p-1 hover:bg-gray-100 rounded", tokens.interactive.clickable.subtle)}>
          <MoreHorizontal className={cn("w-4 h-4", tokens.content.icon.muted)} />
        </button>
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
];

export const FormManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  
  return (
    <div className="space-y-6">
      {/* アクションバー */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5", tokens.content.icon.muted)} />
            <input
              type="text"
              placeholder="フォームを検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={cn(
                "w-full pl-10 pr-4 py-2 rounded-lg border",
                tokens.structure.border.input,
                tokens.interactive.form.input,
                "focus:outline-none focus:ring-2 focus:ring-primary"
              )}
            />
          </div>
        </div>
        <Button 
          intent="primary" 
          size="medium"
          onClick={() => navigate('/forms/new')}
        >
          <Plus className="w-4 h-4 mr-2" />
          新規フォーム
        </Button>
      </div>

      {/* フィルターバー */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className={cn("w-4 h-4", tokens.content.icon.muted)} />
          <span className={cn("text-sm font-medium", tokens.content.text.secondary)}>フィルター:</span>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={cn(
            "px-3 py-1.5 rounded-lg border text-sm",
            tokens.structure.border.input,
            tokens.interactive.form.input
          )}
        >
          <option value="all">すべてのステータス</option>
          <option value="active">公開中</option>
          <option value="inactive">非公開</option>
          <option value="draft">下書き</option>
        </select>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className={cn(
            "px-3 py-1.5 rounded-lg border text-sm",
            tokens.structure.border.input,
            tokens.interactive.form.input
          )}
        >
          <option value="all">すべてのタイプ</option>
          <option value="contact">お問い合わせ</option>
          <option value="registration">登録フォーム</option>
          <option value="survey">アンケート</option>
          <option value="feedback">フィードバック</option>
          <option value="lead-generation">リード獲得</option>
        </select>
        <div className="ml-auto flex items-center gap-2">
          <span className={cn("text-sm", tokens.content.text.secondary)}>
            {sampleForms.length}件
          </span>
          <Button intent="outline" size="small">
            <Download className="w-4 h-4 mr-2" />
            エクスポート
          </Button>
        </div>
      </div>

      {/* テーブル */}
      <div className={cn('overflow-hidden rounded-lg border', tokens.structure.border.subtle)}>
        <DataTable 
          columns={formColumns} 
          data={sampleForms} 
          emptyMessage="フォームがありません"
        />
      </div>
    </div>
  );
};