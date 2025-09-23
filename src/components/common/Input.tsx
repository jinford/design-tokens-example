/**
 * Semantic Input Component
 * shadcn/uiのInput系コンポーネントのラッパー
 * セマンティックなバリアントと追加機能を提供
 */

import React from 'react';
import { Input as ShadcnInput } from '@/components/ui/input';
import { Label as ShadcnLabel } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import * as tokens from '@/design-tokens/semantic-tokens';

// ==========================================
// Input Component
// ==========================================

export type InputSize = 'small' | 'medium' | 'large';
export type InputState = 'default' | 'success' | 'warning' | 'error';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 入力フィールドのサイズ */
  size?: InputSize;
  /** フィールドの状態 */
  state?: InputState;
  /** ヘルパーテキスト */
  helperText?: string;
  /** エラーメッセージ */
  errorMessage?: string;
  /** 成功メッセージ */
  successMessage?: string;
  /** 左側のアイコンまたは要素 */
  leftElement?: React.ReactNode;
  /** 右側のアイコンまたは要素 */
  rightElement?: React.ReactNode;
  /** フル幅表示 */
  fullWidth?: boolean;
}

const inputSizeClasses: Record<InputSize, string> = {
  small: 'h-8 text-xs',
  medium: 'h-10 text-sm',
  large: 'h-12 text-base',
};

const inputStateModifiers: Record<Exclude<InputState, 'default'>, string> = {
  success: tokens.interactive.form.input.success,
  warning: tokens.interactive.form.input.warning,
  error: tokens.interactive.form.input.error,
};

/**
 * セマンティックInputコンポーネント
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'medium',
      state = 'default',
      helperText,
      errorMessage,
      successMessage,
      leftElement,
      rightElement,
      fullWidth = false,
      className,
      ...props
    },
    ref
  ) => {
    // 状態に応じたメッセージを決定
    const message = state === 'error' && errorMessage
      ? errorMessage
      : state === 'success' && successMessage
      ? successMessage
      : helperText;

    // メッセージの色を決定
    const messageClass = state === 'error'
      ? tokens.content.text.error
      : state === 'success'
      ? tokens.content.text.success
      : state === 'warning'
      ? tokens.feedback.warning.text
      : tokens.content.text.helper;

    const stateClasses = cn(
      tokens.interactive.form.input.default,
      state !== 'default' && inputStateModifiers[state]
    );

    const inputElement = (
      <ShadcnInput
        ref={ref}
        className={cn(
          tokens.interactive.form.input.base,
          tokens.utility.transition,
          stateClasses,
          inputSizeClasses[size],
          leftElement && 'pl-10',
          rightElement && 'pr-10',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />
    );

    // アイコン付きの場合はラップ
    if (leftElement || rightElement) {
      return (
        <div className={cn('relative', fullWidth && 'w-full')}>
          {leftElement && (
            <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-font-muted">
              {leftElement}
            </div>
          )}
          {inputElement}
          {rightElement && (
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-font-muted">
              {rightElement}
            </div>
          )}
          {message && <p className={cn(messageClass, 'mt-1')}>{message}</p>}
        </div>
      );
    }

    // 通常のインプット
    return (
      <div className={cn(fullWidth && 'w-full')}>
        {inputElement}
        {message && <p className={cn(messageClass, 'mt-1')}>{message}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

// ==========================================
// TextArea Component
// ==========================================

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** フィールドの状態 */
  state?: InputState;
  /** ヘルパーテキスト */
  helperText?: string;
  /** エラーメッセージ */
  errorMessage?: string;
  /** 成功メッセージ */
  successMessage?: string;
  /** フル幅表示 */
  fullWidth?: boolean;
  /** リサイズ可能 */
  resizable?: boolean;
}

/**
 * セマンティックTextAreaコンポーネント
 */
export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      state = 'default',
      helperText,
      errorMessage,
      successMessage,
      fullWidth = false,
      resizable = true,
      className,
      ...props
    },
    ref
  ) => {
    const message = state === 'error' && errorMessage
      ? errorMessage
      : state === 'success' && successMessage
      ? successMessage
      : helperText;

    const messageClass = state === 'error'
      ? tokens.content.text.error
      : state === 'success'
      ? tokens.content.text.success
      : state === 'warning'
      ? tokens.feedback.warning.text
      : tokens.content.text.helper;

    return (
      <div className={cn(fullWidth && 'w-full')}>
        <Textarea
          ref={ref}
          className={cn(
            tokens.interactive.form.input.base,
            tokens.utility.transition,
            tokens.interactive.form.input.default,
            state !== 'default' && inputStateModifiers[state],
            !resizable && 'resize-none',
            fullWidth && 'w-full',
            className
          )}
          {...props}
        />
        {message && <p className={cn(messageClass, 'mt-1')}>{message}</p>}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

// ==========================================
// FormField Component (Label + Input)
// ==========================================

export interface FormFieldProps extends InputProps {
  /** フィールドのラベル */
  label: string;
  /** 必須フィールドかどうか */
  required?: boolean;
  /** ラベルの説明 */
  labelDescription?: string;
  /** フィールドのID（アクセシビリティ用） */
  id?: string;
}

/**
 * FormFieldコンポーネント（Label + Input）
 */
export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      label,
      required = false,
      labelDescription,
      id,
      ...inputProps
    },
    ref
  ) => {
    const fieldId = id || `field-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="space-y-2">
        <Label
          htmlFor={fieldId}
          required={required}
          description={labelDescription}
        >
          {label}
        </Label>
        <Input
          ref={ref}
          id={fieldId}
          required={required}
          {...inputProps}
        />
      </div>
    );
  }
);

FormField.displayName = 'FormField';

// ==========================================
// Label Component
// ==========================================

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** 必須フィールドマーク */
  required?: boolean;
  /** ラベルの説明文 */
  description?: string;
  /** ラベルサイズ */
  size?: 'small' | 'medium' | 'large';
}

/**
 * セマンティックLabelコンポーネント
 */
export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  (
    {
      required = false,
      description,
      size = 'medium',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const labelSizeClasses: Record<NonNullable<LabelProps['size']>, string> = {
      small: 'text-xs',
      medium: 'text-sm',
      large: 'text-base',
    };

    const baseLabelClass = tokens.interactive.form.label;
    const labelClass = required
      ? cn(baseLabelClass, "after:ml-1 after:text-error-subtle-fg after:content-['*']")
      : baseLabelClass;

    return (
      <div>
        <ShadcnLabel
          ref={ref}
          className={cn(labelClass, labelSizeClasses[size], className)}
          {...props}
        >
          {children}
        </ShadcnLabel>
        {description && (
          <p className={cn(tokens.interactive.form.helper, 'mt-0.5')}>{description}</p>
        )}
      </div>
    );
  }
);

Label.displayName = 'Label';

// ==========================================
// Input Group Component
// ==========================================

export interface InputGroupProps {
  children: React.ReactNode;
  /** グループの配置方向 */
  orientation?: 'horizontal' | 'vertical';
  /** 要素間の間隔 */
  spacing?: 'tight' | 'default' | 'relaxed';
  className?: string;
}

export const InputGroup: React.FC<InputGroupProps> = ({
  children,
  orientation = 'vertical',
  spacing = 'default',
  className,
}) => {
  const spacingClass = orientation === 'vertical'
    ? spacing === 'tight' ? 'space-y-2'
      : spacing === 'relaxed' ? 'space-y-6'
      : 'space-y-4'
    : spacing === 'tight' ? 'space-x-2'
      : spacing === 'relaxed' ? 'space-x-6'
      : 'space-x-4';

  const orientationClass = orientation === 'vertical'
    ? 'flex flex-col'
    : 'flex flex-row items-end';

  return (
    <div className={cn(orientationClass, spacingClass, className)}>
      {children}
    </div>
  );
};

export default Input;
