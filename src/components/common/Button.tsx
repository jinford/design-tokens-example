import React from 'react';
import { Button as ShadcnButton, type ButtonProps as ShadcnButtonProps } from '@/components/ui/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { spacingClasses, shadowClasses } from '@/styles/tokens';

// デザイントークンを使用した新しいバリアント定義
const customButtonVariants = cva(
  cn(spacingClasses.button.padding, spacingClasses.button.gap),
  {
    variants: {
      variant: {
        // デザイントークンベースのバリアント
        primary:
          cn('bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active', shadowClasses.button.raised, shadowClasses.button.hover),
        secondary:
          cn('bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active', shadowClasses.button.raised),
        'primary-subtle':
          'bg-primary-subtle text-primary-subtle-foreground hover:bg-primary-subtle-hover',
        'secondary-subtle':
          'bg-secondary-subtle text-secondary-subtle-foreground hover:bg-secondary-subtle-hover',
        success:
          cn('bg-success-solid-bg text-success-solid-fg hover:opacity-90', shadowClasses.button.raised),
        warning:
          cn('bg-warning-solid-bg text-warning-solid-fg hover:opacity-90', shadowClasses.button.raised),
        error:
          cn('bg-error-solid-bg text-error-solid-fg hover:opacity-90', shadowClasses.button.raised),
        info:
          cn('bg-info-solid-bg text-info-solid-fg hover:opacity-90', shadowClasses.button.raised),
        // shadcn/ui互換バリアント
        default: cn('bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active', shadowClasses.button.raised, shadowClasses.button.hover),
        destructive: cn('bg-error-solid-bg text-error-solid-fg hover:opacity-90', shadowClasses.button.raised),
        outline: cn('border border-border bg-transparent hover:bg-surface-overlay', shadowClasses.button.default),
        ghost: 'hover:bg-surface-overlay hover:text-font-default',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: spacingClasses.button.padding,
        sm: spacingClasses.button.small.padding,
        lg: spacingClasses.button.large.padding,
        icon: 'p-2',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends Omit<ShadcnButtonProps, 'variant'>,
    VariantProps<typeof customButtonVariants> {
  variant?: 
    | 'primary'
    | 'secondary'
    | 'primary-subtle'
    | 'secondary-subtle'
    | 'success'
    | 'warning'
    | 'error'
    | 'info'
    | 'default'
    | 'destructive'
    | 'outline'
    | 'ghost'
    | 'link';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size, ...props }, ref) => {
    // shadcn/uiのButtonコンポーネントにマッピング
    const shadcnVariant = 
      variant === 'primary' || variant === 'primary-subtle' || variant === 'secondary' || variant === 'secondary-subtle' ||
      variant === 'success' || variant === 'warning' || variant === 'error' || variant === 'info'
        ? 'default' // カスタムバリアントはdefaultとして扱う
        : variant as ShadcnButtonProps['variant'];

    return (
      <ShadcnButton
        ref={ref}
        variant={shadcnVariant}
        size={size}
        className={cn(customButtonVariants({ variant }), className)}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';