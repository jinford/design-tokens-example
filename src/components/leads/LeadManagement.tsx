/**
 * リード管理コンポーネント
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
  UserCheck,
  Eye,
  Star,
  MoreHorizontal,
  Phone,
  Mail,
  Building,
} from 'lucide-react';

// リードデータの型定義
export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  position: string;
  phone: string;
  score: number;
  status: 'new' | 'qualified' | 'contacted' | 'nurturing' | 'converted' | 'lost';
  source: 'website' | 'social' | 'referral' | 'email' | 'event';
  createdAt: string;
  lastActivity: string;
}

function formatScore(score: number): string {
  return `${score}/100`;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'new': return cn(tokens.feedback.info.surface, tokens.feedback.info.text);
    case 'qualified': return cn(tokens.feedback.success.surface, tokens.feedback.success.text);
    case 'contacted': return cn(tokens.feedback.warning.surface, tokens.feedback.warning.text);
    case 'nurturing': return cn(tokens.structure.container.highlight, tokens.content.text.primary);
    case 'converted': return cn(tokens.feedback.success.surface, tokens.feedback.success.text);
    case 'lost': return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
    default: return cn(tokens.content.status.inactive.surface, tokens.content.status.inactive.text);
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'new': return '新規';
    case 'qualified': return '見込み';
    case 'contacted': return '接触済み';
    case 'nurturing': return '育成中';
    case 'converted': return '成約';
    case 'lost': return '失注';
    default: return status;
  }
};

const getSourceLabel = (source: string) => {
  switch (source) {
    case 'website': return 'ウェブサイト';
    case 'social': return 'SNS';
    case 'referral': return '紹介';
    case 'email': return 'メール';
    case 'event': return 'イベント';
    default: return source;
  }
};

const getSourceBadgeVariant = (source: string) => {
  switch (source) {
    case 'website': return 'default';
    case 'social': return 'info';
    case 'referral': return 'success';
    case 'email': return 'warning';
    case 'event': return 'secondary';
    default: return 'default';
  }
};

// サンプルデータ
const sampleLeads: Lead[] = [
  {
    id: '1',
    name: '田中太郎',
    email: 'tanaka@example.com',
    company: '株式会社サンプル',
    position: 'マーケティング部長',
    phone: '090-1234-5678',
    score: 85,
    status: 'qualified',
    source: 'website',
    createdAt: '2024-01-15',
    lastActivity: '2024-01-20',
  },
  {
    id: '2',
    name: '佐藤花子',
    email: 'sato@corp.com',
    company: 'コーポレーション株式会社',
    position: 'IT部門責任者',
    phone: '080-9876-5432',
    score: 72,
    status: 'contacted',
    source: 'social',
    createdAt: '2024-01-18',
    lastActivity: '2024-01-22',
  },
  {
    id: '3',
    name: '鈴木一郎',
    email: 'suzuki@business.jp',
    company: '有限会社ビジネス',
    position: '代表取締役',
    phone: '070-5555-7777',
    score: 95,
    status: 'nurturing',
    source: 'referral',
    createdAt: '2024-01-10',
    lastActivity: '2024-01-23',
  },
  {
    id: '4',
    name: '高橋美咲',
    email: 'takahashi@startup.co.jp',
    company: 'スタートアップ株式会社',
    position: 'CTO',
    phone: '090-3333-4444',
    score: 60,
    status: 'new',
    source: 'event',
    createdAt: '2024-01-22',
    lastActivity: '2024-01-22',
  },
];

// テーブルカラム定義
const leadColumns: ColumnDef<Lead>[] = [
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
    header: 'リード情報',
    cell: ({ row }) => (
      <div>
        <div className={cn("font-medium", tokens.content.text.primary)}>{row.original.name}</div>
        <div className={cn("text-sm flex items-center gap-2", tokens.content.text.secondary)}>
          <Mail className="w-3 h-3" />
          {row.original.email}
        </div>
        <div className={cn("text-sm flex items-center gap-2", tokens.content.text.secondary)}>
          <Phone className="w-3 h-3" />
          {row.original.phone}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'company',
    header: '所属',
    cell: ({ row }) => (
      <div>
        <div className={cn("font-medium flex items-center gap-2", tokens.content.text.primary)}>
          <Building className="w-4 h-4" />
          {row.original.company}
        </div>
        <div className={cn("text-sm", tokens.content.text.secondary)}>{row.original.position}</div>
      </div>
    ),
  },
  {
    accessorKey: 'score',
    header: 'スコア',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Star className={cn("w-4 h-4", row.original.score >= 80 ? "text-yellow-500" : "text-gray-400")} />
        <span className={cn("font-medium", tokens.content.text.primary)}>
          {formatScore(row.original.score)}
        </span>
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'ステータス',
    cell: ({ row }) => (
      <span className={cn(
        "inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md",
        getStatusColor(row.original.status)
      )}>
        {getStatusLabel(row.original.status)}
      </span>
    ),
  },
  {
    accessorKey: 'source',
    header: '獲得元',
    cell: ({ row }) => (
      <Badge size="small" variant={getSourceBadgeVariant(row.original.source) as any}>
        {getSourceLabel(row.original.source)}
      </Badge>
    ),
  },
  {
    accessorKey: 'lastActivity',
    header: '最終活動',
    cell: ({ row }) => (
      <span className={tokens.content.text.secondary}>
        {new Date(row.original.lastActivity).toLocaleDateString('ja-JP', {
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

export const LeadManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [scoreFilter, setScoreFilter] = useState<string>('all');
  
  return (
    <div className="space-y-6">
      {/* アクションバー */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className={cn("absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5", tokens.content.icon.muted)} />
            <input
              type="text"
              placeholder="リードを検索..."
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
          onClick={() => navigate('/leads/new')}
        >
          <Plus className="w-4 h-4 mr-2" />
          新規リード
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
          <option value="new">新規</option>
          <option value="qualified">見込み</option>
          <option value="contacted">接触済み</option>
          <option value="nurturing">育成中</option>
          <option value="converted">成約</option>
          <option value="lost">失注</option>
        </select>
        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className={cn(
            "px-3 py-1.5 rounded-lg border text-sm",
            tokens.structure.border.input,
            tokens.interactive.form.input
          )}
        >
          <option value="all">すべての獲得元</option>
          <option value="website">ウェブサイト</option>
          <option value="social">SNS</option>
          <option value="referral">紹介</option>
          <option value="email">メール</option>
          <option value="event">イベント</option>
        </select>
        <select
          value={scoreFilter}
          onChange={(e) => setScoreFilter(e.target.value)}
          className={cn(
            "px-3 py-1.5 rounded-lg border text-sm",
            tokens.structure.border.input,
            tokens.interactive.form.input
          )}
        >
          <option value="all">すべてのスコア</option>
          <option value="high">高スコア (80+)</option>
          <option value="medium">中スコア (50-79)</option>
          <option value="low">低スコア (&lt;50)</option>
        </select>
        <div className="ml-auto flex items-center gap-2">
          <span className={cn("text-sm", tokens.content.text.secondary)}>
            {sampleLeads.length}件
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
          columns={leadColumns} 
          data={sampleLeads} 
          emptyMessage="リードがありません"
        />
      </div>
    </div>
  );
};