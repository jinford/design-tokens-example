/**
 * Semantic Alert Component
 * shadcn/ui Alertコンポーネントのラッパー
 * セマンティックなバリアントと追加機能を提供
 */

import React from 'react';
import {
  Alert as ShadcnAlert,
  AlertDescription as ShadcnAlertDescription,
  AlertTitle as ShadcnAlertTitle,
} from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';

// ==========================================
// Alert Component
// ==========================================

export type AlertVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
export type AlertStyle = 'filled' | 'subtle' | 'outlined';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  /** アラートのバリアント */
  variant?: AlertVariant;
  /** アラートのスタイル */
  style?: AlertStyle;
  /** タイトル */
  title?: string;
  /** 説明文 */
  description?: string;
  /** アイコン */
  icon?: React.ReactNode;
  /** アクションボタンやリンク */
  action?: React.ReactNode;
  /** 閉じることができるか */
  dismissible?: boolean;
  /** 閉じるボタンのコールバック */
  onDismiss?: () => void;
  /** コンパクト表示 */
  compact?: boolean;
}

// デフォルトアイコン
const defaultIcons = {
  success: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  error: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  info: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  default: null,
};

// バリアントスタイル
const variantStyles: Record<AlertVariant, Record<AlertStyle, string>> = {
  default: {
    filled: 'bg-secondary text-secondary-foreground border border-secondary',
    subtle: 'bg-secondary-subtle text-font-default border border-border-subtle',
    outlined: 'bg-transparent text-font-default border border-border',
  },
  success: {
    filled: cn(tokens.feedback.success.solid, 'border border-success-border/80'),
    subtle: cn(tokens.feedback.success.surface, tokens.feedback.success.text, tokens.feedback.success.border),
    outlined: cn('bg-transparent', tokens.feedback.success.text, tokens.feedback.success.border),
  },
  warning: {
    filled: cn(tokens.feedback.warning.solid, 'border border-warning-border/80'),
    subtle: cn(tokens.feedback.warning.surface, tokens.feedback.warning.text, tokens.feedback.warning.border),
    outlined: cn('bg-transparent', tokens.feedback.warning.text, tokens.feedback.warning.border),
  },
  error: {
    filled: cn(tokens.feedback.error.solid, 'border border-error-border/80'),
    subtle: cn(tokens.feedback.error.surface, tokens.feedback.error.text, tokens.feedback.error.border),
    outlined: cn('bg-transparent', tokens.feedback.error.text, tokens.feedback.error.border),
  },
  info: {
    filled: cn(tokens.feedback.info.solid, 'border border-info-border/80'),
    subtle: cn(tokens.feedback.info.surface, tokens.feedback.info.text, tokens.feedback.info.border),
    outlined: cn('bg-transparent', tokens.feedback.info.text, tokens.feedback.info.border),
  },
};

/**
 * セマンティックAlertコンポーネント
 */
export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = 'default',
      style = 'subtle',
      title,
      description,
      icon,
      action,
      dismissible = false,
      onDismiss,
      compact = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = React.useState(true);

    if (!isVisible) return null;

    const handleDismiss = () => {
      setIsVisible(false);
      onDismiss?.();
    };

    // デフォルトアイコンを使用するか
    const displayIcon = icon !== undefined ? icon : defaultIcons[variant];

    return (
      <ShadcnAlert
        ref={ref}
        className={cn(
          variantStyles[variant][style],
          compact ? 'p-3' : 'p-4',
          className
        )}
        {...props}
      >
        {/* アイコン - shadcn/uiのグリッドレイアウトと互換 */}
        {displayIcon && displayIcon}
        
        {title && (
          <ShadcnAlertTitle className={cn(compact && 'text-sm')}>
            {title}
          </ShadcnAlertTitle>
        )}
        
        {description && (
          <ShadcnAlertDescription className={cn(compact && 'text-xs')}>
            {description}
          </ShadcnAlertDescription>
        )}
        
        {children}
        
        {action && (
          <div className="col-start-2 mt-3">
            {action}
          </div>
        )}

        {/* 閉じるボタン */}
        {dismissible && (
          <button
            onClick={handleDismiss}
            className={cn(
              'absolute top-3 right-3',
              'text-current opacity-70 hover:opacity-100',
              tokens.interactive.transitionColors,
              tokens.utility.focusRing,
              'rounded-md'
            )}
            aria-label="Dismiss alert"
          >
            <svg
              className={cn('h-4 w-4', compact && 'h-3 w-3')}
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
      </ShadcnAlert>
    );
  }
);

Alert.displayName = 'Alert';

// ==========================================
// Alert List Component
// ==========================================

export interface AlertListProps {
  /** アラートのリスト */
  alerts: Array<{
    id: string;
    variant?: AlertVariant;
    title?: string;
    description?: string;
    dismissible?: boolean;
  }>;
  /** アラート削除時のコールバック */
  onDismiss?: (id: string) => void;
  /** リスト全体のクラス */
  className?: string;
  /** アラート間の間隔 */
  spacing?: 'tight' | 'default' | 'relaxed';
}

export const AlertList: React.FC<AlertListProps> = ({
  alerts,
  onDismiss,
  className,
  spacing = 'default',
}) => {
  const spacingClass = spacing === 'tight'
    ? 'space-y-2'
    : spacing === 'relaxed'
    ? 'space-y-4'
    : 'space-y-3';

  return (
    <div className={cn(spacingClass, className)}>
      {alerts.map((alert) => (
        <Alert
          key={alert.id}
          variant={alert.variant}
          title={alert.title}
          description={alert.description}
          dismissible={alert.dismissible}
          onDismiss={() => onDismiss?.(alert.id)}
        />
      ))}
    </div>
  );
};

// ==========================================
// Toast Alert Component
// ==========================================

export interface ToastAlertProps extends AlertProps {
  /** 自動的に非表示にするまでの時間（ミリ秒） */
  duration?: number;
  /** 表示位置 */
  position?: 'top' | 'bottom';
  /** 水平位置 */
  align?: 'left' | 'center' | 'right';
}

export const ToastAlert: React.FC<ToastAlertProps> = ({
  duration = 5000,
  position = 'bottom',
  align = 'right',
  ...alertProps
}) => {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration]);

  if (!isVisible) return null;

  const positionClasses = {
    top: 'top-4',
    bottom: 'bottom-4',
  };

  const alignClasses = {
    left: 'left-4',
    center: 'left-1/2 -translate-x-1/2',
    right: 'right-4',
  };

  return (
    <div
      className={cn(
        'fixed z-50',
        positionClasses[position],
        alignClasses[align],
        'animate-in fade-in slide-in-from-bottom-2',
        'max-w-md'
      )}
    >
      <Alert
        {...alertProps}
        dismissible
        onDismiss={() => setIsVisible(false)}
        compact
      />
    </div>
  );
};

// ==========================================
// Inline Alert Component
// ==========================================

export interface InlineAlertProps {
  /** アラートのバリアント */
  variant?: 'success' | 'warning' | 'error' | 'info';
  /** メッセージ */
  children: React.ReactNode;
  /** クラス名 */
  className?: string;
}

export const InlineAlert: React.FC<InlineAlertProps> = ({
  variant = 'info',
  children,
  className,
}) => {
  const variantClasses = {
    success: tokens.feedback.success.text,
    warning: tokens.feedback.warning.text,
    error: tokens.feedback.error.text,
    info: tokens.feedback.info.text,
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1',
        tokens.content.text.helper,
        'font-medium uppercase tracking-wide',
        variantClasses[variant],
        className
      )}
    >
      {defaultIcons[variant]}
      {children}
    </span>
  );
};

export default Alert;
