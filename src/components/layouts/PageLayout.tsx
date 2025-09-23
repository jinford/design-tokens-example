/**
 * ページレイアウトコンポーネント
 * ページのヘッダー、パンくず、アクションボタンを統一的に管理
 */

import React from 'react';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';
import { ChevronRight } from 'lucide-react';

export interface PageLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  subtitle,
  actions,
  children,
}) => {
  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className={tokens.content.heading.page}>{title}</h1>
          {subtitle && (
            <p className={cn("mt-1", tokens.content.text.secondary)}>{subtitle}</p>
          )}
        </div>
        {actions && (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            {actions}
          </div>
        )}
      </div>

      {/* コンテンツ */}
      <div>{children}</div>
    </div>
  );
};