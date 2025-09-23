import React from 'react';
import { Button as ShadcnButton, type ButtonProps as ShadcnButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';

// セマンティックなバリアント名のマッピング
export type ButtonIntent =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'ghost'
  | 'outline'
  | 'link'
  | 'success'
  | 'warning'
  | 'info';
export type ButtonSize = 'small' | 'medium' | 'large' | 'icon';

const intentToVariant: Record<ButtonIntent, ShadcnButtonProps['variant']> = {
  primary: 'default',
  secondary: 'secondary',
  danger: 'destructive',
  ghost: 'ghost',
  outline: 'outline',
  link: 'link',
  success: 'default',
  warning: 'default',
  info: 'default',
};

const sizeMap: Record<ButtonSize, ShadcnButtonProps['size']> = {
  small: 'sm',
  medium: 'default',
  large: 'lg',
  icon: 'icon',
};

// セマンティックバリアントの追加スタイル
const intentStyles: Record<ButtonIntent, string> = {
  primary: tokens.intent.action.primary,
  secondary: tokens.intent.action.secondary,
  danger: tokens.intent.action.danger,
  ghost: tokens.intent.action.ghost,
  outline: tokens.intent.action.outline,
  link: tokens.intent.action.link,
  success: tokens.intent.action.success,
  warning: tokens.intent.action.warning,
  info: tokens.intent.action.info,
};

export interface ButtonProps extends Omit<ShadcnButtonProps, 'variant' | 'size'> {
  /** ボタンの用途・意図 */
  intent?: ButtonIntent;
  /** ボタンのサイズ */
  size?: ButtonSize;
  /** ローディング状態 */
  isLoading?: boolean;
  /** 左側のアイコン */
  leftIcon?: React.ReactNode;
  /** 右側のアイコン */
  rightIcon?: React.ReactNode;
  /** フル幅表示 */
  fullWidth?: boolean;
}

/**
 * セマンティックButtonコンポーネント
 * shadcn/ui Buttonをラップし、より直感的なAPIを提供
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      intent = 'primary',
      size = 'medium',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;
    
    return (
      <ShadcnButton
        ref={ref}
        variant={intentToVariant[intent]}
        size={sizeMap[size]}
        disabled={isDisabled}
        aria-busy={isLoading}
        className={cn(
          intentStyles[intent],
          fullWidth && 'w-full',
          isLoading && 'cursor-wait',
          className
        )}
        {...props}
      >
        {/* ローディングスピナー */}
        {isLoading && (
          <svg
            className="-ml-1 mr-2 h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            role="status"
            aria-hidden
          >
            <circle
              className="opacity-20"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        
        {/* 左アイコン */}
        {!isLoading && leftIcon && (
          <span className="-ml-1 inline-flex items-center">{leftIcon}</span>
        )}
        
        {/* ボタンテキスト */}
        {children}
        
        {/* 右アイコン */}
        {!isLoading && rightIcon && (
          <span className="-mr-1 inline-flex items-center">{rightIcon}</span>
        )}
      </ShadcnButton>
    );
  }
);

Button.displayName = 'Button';

// ==========================================
// Button Group Component
// ==========================================

export interface ButtonGroupProps {
  children: React.ReactNode;
  /** グループの配置方向 */
  orientation?: 'horizontal' | 'vertical';
  /** ボタン間の間隔 */
  spacing?: 'none' | 'small' | 'medium';
  /** ボタンを結合表示 */
  attached?: boolean;
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  orientation = 'horizontal',
  spacing = 'small',
  attached = false,
  className,
}) => {
  const orientationClass = orientation === 'vertical' 
    ? 'flex-col' 
    : 'flex-row';

  const spacingClass = attached
    ? ''
    : spacing === 'none'
    ? ''
    : spacing === 'small'
    ? orientation === 'vertical' ? 'gap-1' : 'gap-1'
    : orientation === 'vertical' ? 'gap-2' : 'gap-2';

  const attachedClass = attached
    ? orientation === 'vertical'
      ? '[&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:not(:first-child)]:-mt-px'
      : '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px'
    : '';

  return (
    <div
      className={cn(
        'inline-flex',
        orientationClass,
        spacingClass,
        attachedClass,
        className
      )}
    >
      {children}
    </div>
  );
};

// ==========================================
// Icon Button Component (便利なショートカット)
// ==========================================

export interface IconButtonProps extends Omit<ButtonProps, 'size'> {
  /** アイコンボタンのサイズ */
  size?: 'small' | 'medium' | 'large';
  /** アクセシビリティ用のラベル */
  'aria-label': string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ size = 'medium', children, className, ...props }, ref) => {
    const iconSizeMap: Record<NonNullable<IconButtonProps['size']>, string> = {
      small: 'h-8 w-8',
      medium: 'h-9 w-9',
      large: 'h-11 w-11',
    };

    return (
      <Button
        ref={ref}
        size="icon"
        className={cn(iconSizeMap[size], className)}
        {...props}
      >
        {children}
      </Button>
    );
  }
);

IconButton.displayName = 'IconButton';
