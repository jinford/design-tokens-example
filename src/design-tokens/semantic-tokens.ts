/**
 * Semantic Design Tokens
 * 用途と意図に基づいた命名でデザインシステムを定義
 *
 * 原則：
 * - WHEREではなくWHATとWHY（どこで使うかではなく、何のために使うか）
 * - ユーザーの意図と行動に基づく
 * - 一貫性と予測可能性
 */

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';
const disabledState = 'disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none';
const interactiveTransition = 'transition-colors transition-shadow duration-200 ease-out';
const subtleShadow = 'shadow-xs md:shadow-sm';
const strongShadow = 'shadow-sm md:shadow-md';

export const utility = {
  focusRing,
  disabled: disabledState,
  transition: interactiveTransition,
  transitionColors: interactiveTransition,
  subtleShadow,
  strongShadow,
  truncate: 'truncate',
  skeleton: 'animate-pulse bg-secondary-subtle rounded-md',
  buttonBase: `${interactiveTransition} ${focusRing} ${disabledState} font-medium rounded-md`,
} as const;

export const feedback = {
  success: {
    surface: 'bg-success-subtle-bg',
    border: 'border border-success-border/70',
    text: 'text-success-subtle-fg',
    icon: 'text-success-solid-bg',
    solid: 'bg-success-solid-bg text-success-solid-fg',
  },
  warning: {
    surface: 'bg-warning-subtle-bg',
    border: 'border border-warning-border/70',
    text: 'text-warning-subtle-fg',
    icon: 'text-warning-solid-bg',
    solid: 'bg-warning-solid-bg text-warning-solid-fg',
  },
  error: {
    surface: 'bg-error-subtle-bg',
    border: 'border border-error-border/70',
    text: 'text-error-subtle-fg',
    icon: 'text-error-solid-bg',
    solid: 'bg-error-solid-bg text-error-solid-fg',
  },
  info: {
    surface: 'bg-info-subtle-bg',
    border: 'border border-info-border/70',
    text: 'text-info-subtle-fg',
    icon: 'text-info-solid-bg',
    solid: 'bg-info-solid-bg text-info-solid-fg',
  },
  loading: {
    spinner: 'animate-spin text-font-muted',
    skeleton: 'animate-pulse bg-secondary-subtle rounded-md',
    overlay: 'bg-surface-backdrop backdrop-blur-sm',
  },
  empty: {
    container: 'text-center py-12',
    icon: 'mx-auto text-font-muted mb-4',
    title: 'text-sm font-medium text-font-default',
    description: 'text-sm text-font-muted mt-1',
  },
  progress: {
    bar: 'bg-secondary-subtle rounded-full overflow-hidden',
    fill: 'bg-primary h-full transition-all duration-300 ease-out',
    text: 'text-xs font-medium text-font-muted',
  },
} as const;

const buttonBase = utility.buttonBase;
const quietButtonBase = `${interactiveTransition} ${focusRing} ${disabledState}`;

// ========================================
// Intent-based Colors - 意図に基づく色定義
// ========================================
export const intent = {
  action: {
    primary: `${buttonBase} bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active`,
    secondary: `${buttonBase} bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active`,
    tertiary: `${buttonBase} bg-transparent text-font-default hover:bg-secondary-subtle active:bg-secondary-subtle-hover`,
    danger: `${buttonBase} bg-error-solid-bg text-error-solid-fg hover:bg-error active:bg-error-solid-bg/90`,
    success: `${buttonBase} bg-success-solid-bg text-success-solid-fg hover:bg-success`,
    warning: `${buttonBase} bg-warning-solid-bg text-warning-solid-fg hover:bg-warning`,
    info: `${buttonBase} bg-info-solid-bg text-info-solid-fg hover:bg-info`,
    ghost: `${quietButtonBase} bg-transparent text-font-muted hover:text-font-default hover:bg-secondary-subtle`,
    outline: `${quietButtonBase} border border-border text-font-default hover:border-border-strong hover:bg-secondary-subtle`,
    link: `underline-offset-4 text-primary hover:text-primary-hover focus-visible:underline ${focusRing}`,
  },
  feedback: {
    success: feedback.success,
    warning: feedback.warning,
    error: feedback.error,
    info: feedback.info,
  },
  status: {
    active: `${feedback.success.surface} ${feedback.success.text}`,
    inactive: 'bg-secondary-subtle text-font-muted',
    pending: `${feedback.warning.surface} ${feedback.warning.text}`,
    draft: 'bg-secondary-subtle text-font-muted',
    scheduled: `${feedback.info.surface} ${feedback.info.text}`,
    completed: `${feedback.success.surface} ${feedback.success.text}`,
    failed: `${feedback.error.surface} ${feedback.error.text}`,
  },
} as const;

// ========================================
// Typography - 情報の重要度に基づくタイポグラフィ
// ========================================
export const content = {
  heading: {
    page: 'text-3xl font-semibold tracking-tight text-font-default leading-tight',
    section: 'text-xl font-semibold tracking-tight text-font-default leading-tight',
    subsection: 'text-lg font-semibold text-font-default leading-snug',
    label: 'text-sm font-medium uppercase tracking-wide text-font-muted',
  },
  text: {
    primary: 'text-sm leading-6 text-font-default',
    secondary: 'text-sm leading-6 text-font-muted',
    muted: 'text-sm leading-5 text-font-muted',
    helper: 'text-xs leading-5 text-font-muted',
    error: 'text-xs font-medium text-error-subtle-fg',
    success: 'text-xs font-medium text-success-subtle-fg',
  },
  data: {
    value: 'text-3xl font-semibold text-font-default tabular-nums leading-tight',
    label: 'text-xs font-medium text-font-muted uppercase tracking-[0.18em]',
    metric: 'text-lg font-semibold text-font-default tabular-nums',
    change: 'text-xs font-medium tabular-nums',
  },
  icon: {
    primary: 'text-font-default',
    muted: 'text-font-muted',
    onBrand: 'text-primary-foreground',
    success: 'text-success-solid-bg',
    warning: 'text-warning-solid-bg',
    error: 'text-error-solid-bg',
    info: 'text-info-solid-bg',
  },
  status: {
    active: {
      surface: `${feedback.success.surface} ${feedback.success.border}`,
      text: feedback.success.text,
    },
    inactive: {
      surface: 'bg-secondary-subtle border border-border-subtle',
      text: 'text-font-muted',
    },
    pending: {
      surface: `${feedback.warning.surface} ${feedback.warning.border}`,
      text: feedback.warning.text,
    },
  },
} as const;

// ========================================
// Layout - 情報の構造化
// ========================================
export const structure = {
  page: {
    wrapper: 'min-h-screen bg-surface-default text-font-default',
    sidebar: `w-64 bg-surface-raised border-r border-border-subtle`,
    header: 'h-16 bg-surface-raised border-b border-border-subtle',
    main: 'flex-1 overflow-y-auto bg-surface-default',
    content: 'w-full px-6 py-8 sm:px-12 sm:py-10',
  },
  container: {
    card: `bg-surface-raised border border-border-subtle rounded-lg ${subtleShadow}`,
    section: `bg-surface-default border border-border-subtle rounded-lg ${subtleShadow}`,
    panel: `bg-surface-raised border border-border rounded-lg ${strongShadow}`,
    brand: 'bg-primary text-primary-foreground',
    highlight: 'bg-primary-subtle text-primary-subtle-foreground',
  },
  border: {
    subtle: 'border border-border-subtle',
    section: 'border-b border-border-subtle',
    strong: 'border border-border',
  },
  spacing: {
    page: 'px-6 py-8 sm:px-10 sm:py-12',
    section: 'space-y-6 sm:space-y-8',
    card: 'p-5 sm:p-6',
    compact: 'p-4 space-y-3',
    comfortable: 'p-6 space-y-4',
    breathe: 'p-8 space-y-6',
  },
} as const;

// ========================================
// Interactive - インタラクション要素
// ========================================
export const interactive = {
  nav: {
    item: {
      base: `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${interactiveTransition}`,
      inactive: 'text-font-muted hover:bg-secondary-subtle hover:text-font-default',
      active: 'bg-secondary-subtle text-font-default',
    },
    tab: {
      base: `px-4 py-2 text-sm font-medium border-b-2 ${interactiveTransition}`,
      inactive: 'text-font-muted border-transparent hover:text-font-default hover:border-border',
      active: 'text-font-default border-primary',
    },
  },
  form: {
    input: {
      base: 'w-full rounded-md border border-input bg-input-bg px-3 py-2 text-sm shadow-xs placeholder:text-font-muted',
      default: `${focusRing} focus-visible:border-primary focus-visible:ring-primary/30 focus-visible:ring-4`,
      success: 'border-success-border focus-visible:border-success focus-visible:ring-success/30',
      warning: 'border-warning-border focus-visible:border-warning focus-visible:ring-warning/30',
      error: 'border-error-border focus-visible:border-error focus-visible:ring-error/30',
    },
    label: 'block text-sm font-medium text-font-default mb-1',
    helper: 'text-xs text-font-muted mt-1',
    error: 'text-xs font-medium text-error-subtle-fg mt-1',
  },
  clickable: {
    card: `${interactiveTransition} hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,
    row: `${interactiveTransition} hover:bg-secondary-subtle focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,
    item: `${interactiveTransition} rounded-md p-2 hover:bg-secondary-subtle focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`,
    subtle: `${interactiveTransition} hover:bg-secondary-subtle`,
  },
  transitionColors: interactiveTransition,
  focusRing,
} as const;

// ========================================
// Data Visualization - データの可視化
// ========================================
export const visualization = {
  chart: {
    grid: 'stroke-border-subtle',
    axis: 'text-xs text-font-muted',
    legend: 'text-xs text-font-muted',
  },
  metric: {
    positive: {
      text: feedback.success.text,
      bg: feedback.success.surface,
      icon: feedback.success.icon,
    },
    negative: {
      text: feedback.error.text,
      bg: feedback.error.surface,
      icon: feedback.error.icon,
    },
    neutral: {
      text: 'text-font-muted',
      bg: 'bg-secondary-subtle',
      icon: 'text-font-muted',
    },
  },
  table: {
    header: 'bg-secondary-subtle border-b border-border-subtle',
    headerCell: 'px-4 py-3 text-left text-xs font-medium text-font-muted uppercase tracking-[0.12em]',
    body: 'bg-surface-default divide-y divide-border-subtle',
    row: 'hover:bg-secondary-subtle transition-colors',
    cell: 'px-4 py-3 text-sm text-font-default',
  },
} as const;

// ========================================
// Prioritization - 優先度の表現
// ========================================
export const priority = {
  high: {
    badge: `${feedback.error.surface} ${feedback.error.text}`,
    indicator: 'bg-error-solid-bg',
    border: feedback.error.border,
  },
  medium: {
    badge: `${feedback.warning.surface} ${feedback.warning.text}`,
    indicator: 'bg-warning-solid-bg',
    border: feedback.warning.border,
  },
  low: {
    badge: `${feedback.info.surface} ${feedback.info.text}`,
    indicator: 'bg-info-solid-bg',
    border: feedback.info.border,
  },
  none: {
    badge: 'bg-secondary-subtle text-font-muted',
    indicator: 'bg-border',
    border: 'border border-border-subtle',
  },
} as const;
