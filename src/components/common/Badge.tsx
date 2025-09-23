/**
 * Semantic Badge Component
 * shadcn/ui Badgeコンポーネントのラッパー
 * セマンティックなバリアントと追加機能を提供
 */

import React from 'react';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';

// ==========================================
// Badge Component
// ==========================================

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info' | 'outline';
export type BadgeSize = 'small' | 'medium' | 'large';

export interface BadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** バッジのバリアント */
  variant?: BadgeVariant;
  /** バッジのサイズ */
  size?: BadgeSize;
  /** 左側のアイコン */
  leftIcon?: React.ReactNode;
  /** 右側のアイコン */
  rightIcon?: React.ReactNode;
  /** 削除可能なバッジ */
  removable?: boolean;
  /** 削除時のコールバック */
  onRemove?: () => void;
  /** ドット表示（新着通知など） */
  dot?: boolean;
  /** ドットの色 */
  dotColor?: 'success' | 'warning' | 'error' | 'info';
  children?: React.ReactNode;
}

const badgeVariantClasses: Record<BadgeVariant, string> = {
  default: 'bg-secondary-subtle text-font-default border border-border-subtle',
  primary: 'bg-primary-subtle text-primary-subtle-foreground border border-primary-subtle-hover/70',
  success: cn(tokens.feedback.success.surface, tokens.feedback.success.text, tokens.feedback.success.border),
  warning: cn(tokens.feedback.warning.surface, tokens.feedback.warning.text, tokens.feedback.warning.border),
  error: cn(tokens.feedback.error.surface, tokens.feedback.error.text, tokens.feedback.error.border),
  info: cn(tokens.feedback.info.surface, tokens.feedback.info.text, tokens.feedback.info.border),
  outline: 'border border-border text-font-default bg-transparent',
};

const badgeSizeClasses: Record<BadgeSize, string> = {
  small: 'px-2 py-0.5 text-[11px] leading-4',
  medium: 'px-2.5 py-0.5 text-xs leading-5',
  large: 'px-3 py-1 text-sm leading-5',
};

const dotColorClasses = {
  success: 'bg-success-solid-bg',
  warning: 'bg-warning-solid-bg',
  error: 'bg-error-solid-bg',
  info: 'bg-info-solid-bg',
};

/**
 * セマンティックBadgeコンポーネント
 */
export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  (
    {
      variant = 'default',
      size = 'medium',
      leftIcon,
      rightIcon,
      removable = false,
      onRemove,
      dot = false,
      dotColor = 'info',
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full font-medium',
          tokens.utility.transition,
          badgeVariantClasses[variant],
          badgeSizeClasses[size],
          className
        )}
        {...props}
      >
        {/* ドット表示 */}
        {dot && (
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              dotColorClasses[dotColor]
            )}
          />
        )}
        
        {/* 左アイコン */}
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        
        {/* バッジテキスト */}
        {children}
        
        {/* 右アイコン */}
        {rightIcon && !removable && <span className="flex-shrink-0">{rightIcon}</span>}
        
        {/* 削除ボタン */}
        {removable && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            className={cn(
              'ml-0.5 -mr-0.5 flex-shrink-0',
              'hover:opacity-70 transition-opacity',
              'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
              'rounded-full'
            )}
            aria-label="Remove"
          >
            <svg
              className="h-3 w-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

// ==========================================
// Badge Group Component
// ==========================================

export interface BadgeGroupProps {
  children: React.ReactNode;
  /** バッジ間の間隔 */
  spacing?: 'tight' | 'default' | 'relaxed';
  /** 最大表示数 */
  maxItems?: number;
  /** 省略時の表示テキスト */
  moreLabel?: (count: number) => string;
  className?: string;
}

export const BadgeGroup: React.FC<BadgeGroupProps> = ({
  children,
  spacing = 'default',
  maxItems,
  moreLabel = (count) => `+${count}`,
  className,
}) => {
  const childrenArray = React.Children.toArray(children);
  const visibleItems = maxItems ? childrenArray.slice(0, maxItems) : childrenArray;
  const hiddenCount = maxItems ? childrenArray.length - maxItems : 0;

  const spacingClass = spacing === 'tight'
    ? 'gap-1'
    : spacing === 'relaxed'
    ? 'gap-3'
    : 'gap-2';

  return (
    <div className={cn('inline-flex flex-wrap items-center', spacingClass, className)}>
      {visibleItems}
      {hiddenCount > 0 && (
        <Badge variant="outline" size="small">
          {moreLabel(hiddenCount)}
        </Badge>
      )}
    </div>
  );
};

// ==========================================
// Status Badge Component (便利なプリセット)
// ==========================================

export interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  /** ステータスの種類 */
  status: 'active' | 'inactive' | 'pending' | 'success' | 'warning' | 'error' | 'info';
}

const statusConfig = {
  active: { variant: 'success' as const, text: 'Active' },
  inactive: { variant: 'default' as const, text: 'Inactive' },
  pending: { variant: 'warning' as const, text: 'Pending' },
  success: { variant: 'success' as const, text: 'Success' },
  warning: { variant: 'warning' as const, text: 'Warning' },
  error: { variant: 'error' as const, text: 'Error' },
  info: { variant: 'info' as const, text: 'Info' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  children,
  ...props
}) => {
  const config = statusConfig[status];
  
  return (
    <Badge variant={config.variant} dot {...props}>
      {children || config.text}
    </Badge>
  );
};

// ==========================================
// Count Badge Component
// ==========================================

export interface CountBadgeProps extends Omit<BadgeProps, 'children'> {
  /** 表示する数値 */
  count: number;
  /** 最大表示数（これを超えると "max+" と表示） */
  max?: number;
  /** ゼロの時に非表示にする */
  hideZero?: boolean;
}

export const CountBadge: React.FC<CountBadgeProps> = ({
  count,
  max = 99,
  hideZero = true,
  ...props
}) => {
  if (hideZero && count === 0) {
    return null;
  }

  const displayCount = count > max ? `${max}+` : count.toString();

  return (
    <Badge size="small" {...props}>
      {displayCount}
    </Badge>
  );
};

// ==========================================
// Notification Badge Component
// ==========================================

export interface NotificationBadgeProps {
  /** 通知数 */
  count?: number;
  /** 表示位置 */
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  /** ドット表示のみ */
  dot?: boolean;
  /** 子要素（アイコンなど） */
  children: React.ReactNode;
}

const positionClasses = {
  'top-right': 'top-0 right-0 -translate-y-1/2 translate-x-1/2',
  'top-left': 'top-0 left-0 -translate-y-1/2 -translate-x-1/2',
  'bottom-right': 'bottom-0 right-0 translate-y-1/2 translate-x-1/2',
  'bottom-left': 'bottom-0 left-0 translate-y-1/2 -translate-x-1/2',
};

export const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  count = 0,
  position = 'top-right',
  dot = false,
  children,
}) => {
  const showBadge = dot || count > 0;

  return (
    <div className="relative inline-flex">
      {children}
      {showBadge && (
        <span
          className={cn(
            'absolute',
            positionClasses[position],
            dot ? 'h-2 w-2 rounded-full bg-error' : ''
          )}
        >
          {!dot && (
            <CountBadge
              count={count}
              variant="error"
              size="small"
            />
          )}
        </span>
      )}
    </div>
  );
};

export default Badge;
