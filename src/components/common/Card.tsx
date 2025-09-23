/**
 * Semantic Card Component
 * shadcn/ui Cardコンポーネントのラッパー
 * セマンティックなバリアントと追加機能を提供
 */

import React from 'react';
import {
  Card as ShadcnCard,
  CardHeader as ShadcnCardHeader,
  CardTitle as ShadcnCardTitle,
  CardDescription as ShadcnCardDescription,
  CardContent as ShadcnCardContent,
  CardFooter as ShadcnCardFooter,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';

// Cardバリアントの定義
export type CardVariant = 'default' | 'elevated' | 'outline' | 'ghost' | 'interactive';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** カードのバリアント */
  variant?: CardVariant;
  /** クリック可能なカードかどうか */
  clickable?: boolean;
}

const cardVariants: Record<CardVariant, string> = {
  default: tokens.structure.container.card,
  elevated: tokens.structure.container.section,
  outline: 'bg-surface-default border border-border rounded-lg',
  ghost: 'bg-transparent border border-transparent',
  interactive: cn(tokens.structure.container.card, tokens.interactive.clickable.card),
};

/**
 * セマンティックCardコンポーネント
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', clickable = false, ...props }, ref) => {
    return (
      <ShadcnCard
        ref={ref}
        className={cn(
          cardVariants[variant],
          clickable && tokens.interactive.clickable.card,
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

/**
 * CardHeaderコンポーネント
 */
export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <ShadcnCardHeader
        ref={ref}
        className={cn(
          'flex flex-col gap-1.5 px-6 py-5 sm:py-6',
          className
        )}
        {...props}
      />
    );
  }
);

CardHeader.displayName = 'CardHeader';

/**
 * CardTitleコンポーネント
 */
export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    return (
      <ShadcnCardTitle
        ref={ref}
        className={cn(
          tokens.content.heading.subsection,
          className
        )}
        {...props}
      />
    );
  }
);

CardTitle.displayName = 'CardTitle';

/**
 * CardDescriptionコンポーネント
 */
export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    return (
      <ShadcnCardDescription
        ref={ref}
        className={cn(tokens.content.text.secondary, className)}
        {...props}
      />
    );
  }
);

CardDescription.displayName = 'CardDescription';

/**
 * CardContentコンポーネント
 */
export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <ShadcnCardContent
        ref={ref}
        className={cn('px-6 pb-6 pt-4 sm:pt-5', className)}
        {...props}
      />
    );
  }
);

CardContent.displayName = 'CardContent';

/**
 * CardFooterコンポーネント
 */
export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <ShadcnCardFooter
        ref={ref}
        className={cn('flex items-center justify-between gap-2 px-6 pb-6 pt-0', className)}
        {...props}
      />
    );
  }
);

CardFooter.displayName = 'CardFooter';

// ==========================================
// Card Grid Component
// ==========================================

export interface CardGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** グリッドの列数 */
  columns?: 1 | 2 | 3 | 4;
  /** カード間の間隔 */
  gap?: 'small' | 'medium' | 'large';
}

export const CardGrid: React.FC<CardGridProps> = ({
  children,
  columns = 3,
  gap = 'medium',
  className,
  ...props
}) => {
  const columnsClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[columns];

  const gapClass = {
    small: 'gap-4',
    medium: 'gap-6',
    large: 'gap-8',
  }[gap];

  return (
    <div
      className={cn(
        'grid',
        columnsClass,
        gapClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
