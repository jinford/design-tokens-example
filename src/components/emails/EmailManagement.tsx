/**
 * メール管理コンポーネント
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
  Mail,
  Send,
  Eye,
  MousePointer,
  MoreHorizontal,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';

// メールデータの型定義
export interface Email {
  id: string;
  subject: string;
  template: string;
  sender: string;
  recipients: number;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  sentAt: string;
  openRate: number;
  clickRate: number;
  bounceRate: number;
  createdAt: string;
}

function formatNumber(num: number): string {
  return num.toLocaleString();
}

function formatRate(rate: number): string {
  return `${rate.toFixed(1)}%`;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'draft': return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
    case 'scheduled': return cn(tokens.feedback.info.surface, tokens.feedback.info.text);
    case 'sending': return cn(tokens.feedback.warning.surface, tokens.feedback.warning.text);
    case 'sent': return cn(tokens.feedback.success.surface, tokens.feedback.success.text);
    case 'failed': return cn(tokens.feedback.error.surface, tokens.feedback.error.text);
    default: return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'draft': return '下書き';
    case 'scheduled': return '予約済み';
    case 'sending': return '送信中';
    case 'sent': return '送信完了';
    case 'failed': return '送信失敗';
    default: return status;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'draft': return Clock;
    case 'scheduled': return AlertCircle;
    case 'sending': return Send;
    case 'sent': return CheckCircle;
    case 'failed': return XCircle;
    default: return Clock;
  }
};

// サンプルデータ
const sampleEmails: Email[] = [
  {
    id: '1',
    subject: '新製品リリースのお知らせ',
    template: 'product-announcement',
    sender: 'marketing@company.com',
    recipients: 15420,
    status: 'sent',
    sentAt: '2024-01-15T10:00:00Z',
    openRate: 28.4,
    clickRate: 8.2,
    bounceRate: 1.2,
    createdAt: '2024-01-14',
  },
  {
    id: '2',
    subject: '【重要】アカウント情報の更新お願い',
    template: 'account-update',
    sender: 'support@company.com',
    recipients: 8750,
    status: 'sent',
    sentAt: '2024-01-18T14:30:00Z',
    openRate: 45.6,
    clickRate: 12.8,
    bounceRate: 0.8,
    createdAt: '2024-01-17',
  },
  {
    id: '3',
    subject: 'ウェビナー開催のご案内',
    template: 'webinar-invitation',
    sender: 'events@company.com',
    recipients: 12300,
    status: 'scheduled',
    sentAt: '2024-01-25T09:00:00Z',
    openRate: 0,
    clickRate: 0,
    bounceRate: 0,
    createdAt: '2024-01-20',
  },
  {
    id: '4',
    subject: '月次レポート - 1月',
    template: 'monthly-report',
    sender: 'analytics@company.com',
    recipients: 5600,
    status: 'sending',
    sentAt: '2024-01-22T11:15:00Z',
    openRate: 0,
    clickRate: 0,
    bounceRate: 0,
    createdAt: '2024-01-22',
  },
  {
    id: '5',
    subject: '特別オファーのご案内',
    template: 'special-offer',
    sender: 'sales@company.com',
    recipients: 0,
    status: 'draft',
    sentAt: '',
    openRate: 0,
    clickRate: 0,
    bounceRate: 0,
    createdAt: '2024-01-23',
  },
];

// テーブルカラム定義
const emailColumns: ColumnDef<Email>[] = [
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
    accessorKey: 'subject',
    header: 'メール情報',
    cell: ({ row }) => (
      <div>
        <div className={cn("font-medium", tokens.content.text.primary)}>{row.original.subject}</div>
        <div className={cn("text-sm", tokens.content.text.secondary)}>
          送信者: {row.original.sender}
        </div>
        <div className={cn("text-sm", tokens.content.text.secondary)}>
          テンプレート: {row.original.template}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'recipients',
    header: '受信者数',
    cell: ({ row }) => (
      <span className={cn("font-medium", tokens.content.text.primary)}>
        {row.original.recipients > 0 ? formatNumber(row.original.recipients) : '-'}
      </span>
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
    accessorKey: 'openRate',
    header: '開封率',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Eye className="w-4 h-4 text-gray-400" />
        <span className={cn("font-medium", tokens.content.text.primary)}>
          {row.original.openRate > 0 ? formatRate(row.original.openRate) : '-'}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'clickRate',
    header: 'クリック率',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <MousePointer className="w-4 h-4 text-gray-400" />
        <span className={cn("font-medium", tokens.content.text.primary)}>
          {row.original.clickRate > 0 ? formatRate(row.original.clickRate) : '-'}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'bounceRate',
    header: 'バウンス率',
    cell: ({ row }) => (
      <span className={cn(
        "font-medium",
        row.original.bounceRate > 3 ? "text-red-600" : tokens.content.text.primary
      )}>
        {row.original.bounceRate > 0 ? formatRate(row.original.bounceRate) : '-'}
      </span>
    ),
  },
  {
    accessorKey: 'sentAt',
    header: '送信日時',
    cell: ({ row }) => (
      <span className={tokens.content.text.secondary}>
        {row.original.sentAt ? 
          new Date(row.original.sentAt).toLocaleString('ja-JP', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          }) : 
          '-'
        }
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

export const EmailManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [templateFilter, setTemplateFilter] = useState<string>('all');
  
  return (
    <div className="space-y-6">
      {/* アクションバー */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5", tokens.content.icon.muted)} />
            <input
              type="text"
              placeholder="メールを検索..."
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
          onClick={() => navigate('/emails/new')}
        >
          <Plus className="w-4 h-4 mr-2" />
          新規メール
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
          <option value="draft">下書き</option>
          <option value="scheduled">予約済み</option>
          <option value="sending">送信中</option>
          <option value="sent">送信完了</option>
          <option value="failed">送信失敗</option>
        </select>
        <select
          value={templateFilter}
          onChange={(e) => setTemplateFilter(e.target.value)}
          className={cn(
            "px-3 py-1.5 rounded-lg border text-sm",
            tokens.structure.border.input,
            tokens.interactive.form.input
          )}
        >
          <option value="all">すべてのテンプレート</option>
          <option value="product-announcement">製品告知</option>
          <option value="account-update">アカウント更新</option>
          <option value="webinar-invitation">ウェビナー招待</option>
          <option value="monthly-report">月次レポート</option>
          <option value="special-offer">特別オファー</option>
        </select>
        <div className="ml-auto flex items-center gap-2">
          <span className={cn("text-sm", tokens.content.text.secondary)}>
            {sampleEmails.length}件
          </span>
          <Button intent="outline" size="small">
            <Download className="w-4 h-4 mr-2" />
            エクスポート
          </Button>
        </div>
      </div>

      {/* テーブル */}
      <div className={cn('overflow-hidden rounded-lg', tokens.structure.border.subtle)}>
        <DataTable 
          columns={emailColumns} 
          data={sampleEmails} 
          emptyMessage="メールがありません"
        />
      </div>
    </div>
  );
};