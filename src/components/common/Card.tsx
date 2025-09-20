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
import { shadowClasses, spacingClasses } from '@/styles/tokens';

// デザイントークンを適用したCardコンポーネント
export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <ShadcnCard
      className={cn(
        'rounded-lg border border-border bg-surface-raised text-font-default',
        shadowClasses.card.default,
        shadowClasses.card.hover,
        className
      )}
      {...props}
    />
  );
};

// CardHeaderはデザイントークンでスペーシングを適用
export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <ShadcnCardHeader
      className={cn(
        'flex flex-col',
        spacingClasses.card.headerPadding,
        spacingClasses.stack.sm,
        className
      )}
      {...props}
    />
  );
};

// CardTitleはデザイントークンでテキスト色を指定
export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <ShadcnCardTitle
      className={cn(
        'text-2xl font-semibold leading-none tracking-tight text-font-default',
        className
      )}
      {...props}
    />
  );
};

// CardDescriptionはデザイントークンで補助テキスト色を指定
export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <ShadcnCardDescription
      className={cn('text-sm text-font-muted', className)}
      {...props}
    />
  );
};

// CardContentはデザイントークンでスペーシングを適用
export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <ShadcnCardContent
      className={cn(
        spacingClasses.card.bodyPadding,
        'pt-0',
        className
      )}
      {...props}
    />
  );
};

// CardFooterはデザイントークンでスペーシングを適用
export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ 
  className, 
  ...props 
}) => {
  return (
    <ShadcnCardFooter
      className={cn(
        'flex items-center',
        spacingClasses.card.footerPadding,
        'pt-0',
        className
      )}
      {...props}
    />
  );
};