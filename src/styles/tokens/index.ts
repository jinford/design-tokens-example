export * from './colors';
export { defaultTheme } from './colors';
export * from './typography';
export * from './spacing';
export * from './radius';
export * from './shadows';

import type { ColorTheme } from './colors';
import { radiusVariables } from './radius';
import { spacing } from './spacing';
import { shadows } from './shadows';

// CSS変数として適用する関数
export function applyTheme(theme: ColorTheme, isDark: boolean = false) {
  const root = document.documentElement;
  const themeToApply = theme;
  
  // トークンを適用
  Object.entries(themeToApply.tokens).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  })
  
  // radiusトークンを適用
  Object.entries(radiusVariables).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}

// LocalStorageにテーマを保存
export function saveTheme(theme: ColorTheme, isDark: boolean) {
  localStorage.setItem('selectedTheme', JSON.stringify({ theme, isDark }));
}

// LocalStorageからテーマを読み込み
export function loadTheme(): { theme: ColorTheme | null; isDark: boolean } {
  const saved = localStorage.getItem('selectedTheme');
  if (!saved) {
    return { theme: null, isDark: false };
  }
  
  try {
    const parsed = JSON.parse(saved);
    return { theme: parsed.theme, isDark: parsed.isDark };
  } catch {
    return { theme: null, isDark: false };
  }
}

// スペーシングトークンをTailwindクラス名にマッピング
export const spacingClasses = {
  card: {
    padding: 'p-6',           // 1.5rem = 24px
    headerPadding: 'p-6',     
    bodyPadding: 'px-6 pb-6',       
    footerPadding: 'p-6',     
    gap: 'gap-4',             // 1rem = 16px
    compact: {
      padding: 'p-4',         // 1rem = 16px
      gap: 'gap-3',           // 0.75rem = 12px
    },
    spacious: {
      padding: 'p-8',         // 2rem = 32px
      gap: 'gap-6',           // 1.5rem = 24px
    },
  },
  button: {
    padding: 'px-5 py-2.5',   // 1.25rem, 0.625rem
    gap: 'gap-2',             // 0.5rem
    small: {
      padding: 'px-4 py-2',   // 1rem, 0.5rem
    },
    large: {
      padding: 'px-6 py-3',   // 1.5rem, 0.75rem
    },
  },
  input: {
    padding: 'px-4 py-2.5',   
    gap: 'gap-2',             
    helperText: 'mt-1.5',     // 0.375rem = 6px
  },
  form: {
    fieldGap: 'gap-6',        // 1.5rem = 24px
    sectionGap: 'gap-8',      // 2rem = 32px
    labelGap: 'gap-2',        // 0.5rem = 8px
  },
  list: {
    itemGap: 'gap-3',         // 0.75rem = 12px
    itemPadding: 'p-4',       // 1rem = 16px
    dense: {
      itemGap: 'gap-2',       // 0.5rem = 8px
      itemPadding: 'p-3',     // 0.75rem = 12px
    },
    comfortable: {
      itemGap: 'gap-4',       // 1rem = 16px
      itemPadding: 'p-5',     // 1.25rem = 20px
    },
  },
  grid: {
    default: 'gap-6',         // 1.5rem = 24px
    small: 'gap-4',           // 1rem = 16px
    large: 'gap-8',           // 2rem = 32px
  },
  modal: {
    padding: 'p-8',           // 2rem = 32px
    headerPadding: 'p-6',     // 1.5rem = 24px
    bodyPadding: 'p-6',       
    footerPadding: 'p-6',     
    gap: 'gap-6',             
  },
  page: {
    margin: 'm-8',            // 2rem = 32px
    sectionGap: 'gap-12',     // 3rem = 48px
    containerPadding: 'p-8',  // 2rem = 32px
    mobile: {
      margin: 'm-4',          // 1rem = 16px
      sectionGap: 'gap-8',    // 2rem = 32px
      containerPadding: 'p-4', // 1rem = 16px
    },
  },
  sidebar: {
    padding: 'p-4',           // 1rem = 16px
    itemPadding: 'py-3 px-4', // 0.75rem 1rem
    groupGap: 'gap-6',        // 1.5rem = 24px
    itemGap: 'gap-1',         // 0.25rem = 4px
  },
  navigation: {
    height: 'h-16',           // 4rem = 64px
    padding: 'py-4 px-8',     // 1rem 2rem
    itemGap: 'gap-8',         // 2rem = 32px
    mobile: {
      height: 'h-14',         // 3.5rem = 56px
      padding: 'p-4',         // 1rem = 16px
      itemGap: 'gap-4',       // 1rem = 16px
    },
  },
  table: {
    cellPadding: 'p-4',       // 1rem = 16px
    headerPadding: 'p-4',     
    dense: {
      cellPadding: 'p-2',     // 0.5rem = 8px
    },
    comfortable: {
      cellPadding: 'p-5',     // 1.25rem = 20px
    },
  },
  stack: {
    xs: 'space-y-1',          // 0.25rem = 4px
    sm: 'space-y-2',          // 0.5rem = 8px
    md: 'space-y-4',          // 1rem = 16px
    lg: 'space-y-6',          // 1.5rem = 24px
    xl: 'space-y-8',          // 2rem = 32px
  },
  inline: {
    xs: 'space-x-1',          // 0.25rem = 4px
    sm: 'space-x-2',          // 0.5rem = 8px
    md: 'space-x-4',          // 1rem = 16px
    lg: 'space-x-6',          // 1.5rem = 24px
  },
} as const;

// 影トークンをTailwindクラス名にマッピング
export const shadowClasses = {
  card: {
    default: 'shadow-sm',
    hover: 'hover:shadow-md',
    active: 'active:shadow-sm',
    raised: 'shadow-lg',
  },
  button: {
    default: 'shadow-none',
    raised: 'shadow-sm',
    hover: 'hover:shadow',
    active: 'active:shadow-inner',
    floating: 'shadow-md',
  },
  input: {
    default: 'shadow-inner',
    focus: 'focus:ring-2 focus:ring-primary/20',
    error: 'ring-2 ring-error',
    disabled: 'shadow-none',
  },
  dropdown: {
    default: 'shadow-lg',
    large: 'shadow-xl',
  },
  modal: {
    default: 'shadow-2xl',
  },
  tooltip: {
    default: 'shadow-md',
  },
  navigation: {
    default: 'shadow-sm',
    raised: 'shadow',
    sticky: 'shadow-md',
  },
  sidebar: {
    default: 'shadow-sm',
    overlay: 'shadow-lg',
  },
  table: {
    header: 'shadow-sm',
    hover: 'hover:shadow',
  },
  panel: {
    default: 'shadow-sm',
    inset: 'shadow-inner',
  },
  elevation: {
    '0': 'shadow-none',
    '1': 'shadow-sm',
    '2': 'shadow',
    '3': 'shadow-md',
    '4': 'shadow-lg',
    '5': 'shadow-xl',
    '6': 'shadow-2xl',
  },
} as const;

// 型定義
export type SpacingClasses = typeof spacingClasses;
export type ShadowClasses = typeof shadowClasses;