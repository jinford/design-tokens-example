/**
 * キャンペーン管理コンポーネント
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type ColumnDef } from '@tanstack/react-table';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { DataTable } from '@/components/common/DataTable';
import { FormField } from '@/components/common/Input';
import {
  Plus,
  Search,
  Filter,
  Download,
  PlayCircle,
  Eye,
  CheckCircle,
  AlertCircle,
  PauseCircle,
  MoreHorizontal,
} from 'lucide-react';

// キャンペーンデータの型定義
export interface Campaign {
  id: string;
  name: string;
  description: string;
  type: 'email' | 'sms' | 'push';
  status: 'active' | 'paused' | 'scheduled' | 'draft';
  sent: number;
  openRate: number;
  clickRate: number;
  createdAt: string;
}

function formatNumber(num: number): string {
  return num.toLocaleString();
}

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

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'email': return 'メール';
    case 'sms': return 'SMS';
    case 'push': return 'プッシュ';
    default: return type;
  }
};

const getTypeBadgeVariant = (type: string) => {
  switch (type) {
    case 'email': return 'default';
    case 'sms': return 'warning';
    case 'push': return 'info';
    default: return 'default';
  }
};

// サンプルデータ
const sampleCampaigns: Campaign[] = [
  {
    id: '1',
    name: '新製品リリース告知',
    description: '顧客向けの新製品紹介メール',
    type: 'email',
    status: 'active',
    sent: 15420,
    openRate: 28.4,
    clickRate: 8.2,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'ウェビナー参加者募集',
    description: 'セミナー告知キャンペーン',
    type: 'email',
    status: 'scheduled',
    sent: 0,
    openRate: 0,
    clickRate: 0,
    createdAt: '2024-01-20',
  },
  {
    id: '3',
    name: 'アップセルキャンペーン',
    description: '既存顧客向けアップセル提案',
    type: 'sms',
    status: 'paused',
    sent: 8750,
    openRate: 45.2,
    clickRate: 12.8,
    createdAt: '2024-01-12',
  },
];

// テーブルカラム定義
const campaignColumns: ColumnDef<Campaign>[] = [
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
    header: 'キャンペーン名',
    cell: ({ row }) => (
      <div>
        <div className={cn("font-medium", tokens.content.text.primary)}>{row.original.name}</div>
        <div className={cn("text-sm", tokens.content.text.secondary)}>{row.original.description}</div>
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
      const StatusIcon = status === 'active' ? CheckCircle : status === 'scheduled' ? AlertCircle : PauseCircle;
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
    accessorKey: 'sent',
    header: '送信数',
    cell: ({ row }) => (
      <span className={cn("font-medium", tokens.content.text.primary)}>
        {row.original.sent > 0 ? formatNumber(row.original.sent) : '-'}
      </span>
    ),
  },
  {
    accessorKey: 'openRate',
    header: '開封率',
    cell: ({ row }) => (
      <span className={cn("font-medium", tokens.content.text.primary)}>
        {row.original.openRate > 0 ? `${row.original.openRate}%` : '-'}
      </span>
    ),
  },
  {
    accessorKey: 'clickRate',
    header: 'CTR',
    cell: ({ row }) => (
      <span className={cn("font-medium", tokens.content.text.primary)}>
        {row.original.clickRate > 0 ? `${row.original.clickRate}%` : '-'}
      </span>
    ),
  },
  {
    accessorKey: 'createdAt',
    header: '作成日',
    cell: ({ row }) => (
      <span className={tokens.content.text.secondary}>
        {new Date(row.original.createdAt).toLocaleDateString('ja-JP', {
          year: 'numeric',
          month: 'long',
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

export const CampaignManagement: React.FC = () => {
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
              placeholder="キャンペーンを検索..."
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
          onClick={() => navigate('/campaigns/new')}
        >
          <Plus className="w-4 h-4 mr-2" />
          新規キャンペーン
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
          <option value="active">配信中</option>
          <option value="scheduled">予約済み</option>
          <option value="paused">一時停止</option>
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
          <option value="email">メール</option>
          <option value="sms">SMS</option>
          <option value="push">プッシュ</option>
        </select>
        <div className="ml-auto flex items-center gap-2">
          <span className={cn("text-sm", tokens.content.text.secondary)}>
            {sampleCampaigns.length}件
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
          columns={campaignColumns} 
          data={sampleCampaigns} 
          emptyMessage="キャンペーンがありません"
        />
      </div>
    </div>
  );
};