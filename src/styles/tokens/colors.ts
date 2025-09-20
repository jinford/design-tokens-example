// OKLCHカラースケール定義
const colorScales = {
  slate: {
    50: 'oklch(0.97 0.002 240)',
    100: 'oklch(0.95 0.003 240)',
    200: 'oklch(0.91 0.005 240)',
    300: 'oklch(0.77 0.01 240)',
    400: 'oklch(0.64 0.015 240)',
    500: 'oklch(0.52 0.012 240)',
    600: 'oklch(0.41 0.01 240)',
    700: 'oklch(0.33 0.008 240)',
    800: 'oklch(0.24 0.006 240)',
    900: 'oklch(0.16 0.004 240)',
    950: 'oklch(0.10 0.003 240)',
  },
  blue: {
    50: 'oklch(0.97 0.01 237)',
    100: 'oklch(0.93 0.02 237)',
    200: 'oklch(0.87 0.04 237)',
    300: 'oklch(0.78 0.08 237)',
    400: 'oklch(0.66 0.14 237)',
    500: 'oklch(0.55 0.17 237)',
    600: 'oklch(0.46 0.18 237)',
    700: 'oklch(0.39 0.16 237)',
    800: 'oklch(0.32 0.12 237)',
    900: 'oklch(0.26 0.08 237)',
    950: 'oklch(0.18 0.05 237)',
  },
  green: {
    50: 'oklch(0.96 0.02 145)',
    100: 'oklch(0.91 0.04 145)',
    200: 'oklch(0.83 0.08 145)',
    300: 'oklch(0.72 0.12 145)',
    400: 'oklch(0.61 0.14 145)',
    500: 'oklch(0.52 0.14 145)',
    600: 'oklch(0.44 0.12 145)',
    700: 'oklch(0.36 0.10 145)',
    800: 'oklch(0.29 0.08 145)',
    900: 'oklch(0.24 0.06 145)',
    950: 'oklch(0.16 0.04 145)',
  },
  amber: {
    50: 'oklch(0.96 0.03 90)',
    100: 'oklch(0.91 0.06 90)',
    200: 'oklch(0.84 0.11 90)',
    300: 'oklch(0.76 0.15 90)',
    400: 'oklch(0.68 0.17 85)',
    500: 'oklch(0.60 0.17 75)',
    600: 'oklch(0.52 0.15 65)',
    700: 'oklch(0.44 0.12 55)',
    800: 'oklch(0.36 0.10 45)',
    900: 'oklch(0.29 0.08 35)',
    950: 'oklch(0.18 0.05 25)',
  },
  red: {
    50: 'oklch(0.96 0.01 25)',
    100: 'oklch(0.92 0.02 25)',
    200: 'oklch(0.85 0.05 25)',
    300: 'oklch(0.76 0.10 25)',
    400: 'oklch(0.65 0.16 25)',
    500: 'oklch(0.55 0.19 25)',
    600: 'oklch(0.48 0.18 25)',
    700: 'oklch(0.40 0.16 25)',
    800: 'oklch(0.33 0.13 25)',
    900: 'oklch(0.27 0.10 25)',
    950: 'oklch(0.18 0.06 25)',
  },
} as const;

// カラーテーマの型定義
export interface ColorTheme {
  name: string;
  tokens: {
    // テキスト
    'font-default': string;
    'font-muted': string;
    'font-disabled': string;
    'font-selection'?: string;
    
    // 背景
    'surface-default': string;
    'surface-raised': string;
    'surface-overlay': string;
    'surface-selection': string;
    'surface-backdrop'?: string;
    
    // 罫線
    'border': string;
    'border-subtle': string;
    'border-strong': string;
    
    // Primary
    'primary': string;
    'primary-hover': string;
    'primary-active': string;
    'primary-foreground': string;
    'primary-subtle': string;
    'primary-subtle-hover': string;
    'primary-subtle-active'?: string;
    'primary-subtle-foreground': string;
    
    // Secondary
    'secondary': string;
    'secondary-hover': string;
    'secondary-active': string;
    'secondary-foreground': string;
    'secondary-subtle': string;
    'secondary-subtle-hover': string;
    'secondary-subtle-active'?: string;
    'secondary-subtle-foreground': string;
    
    // Success
    'success': string;
    'success-subtle-bg': string;
    'success-subtle-fg': string;
    'success-border': string;
    'success-solid-bg': string;
    'success-solid-fg': string;
    
    // Warning
    'warning': string;
    'warning-subtle-bg': string;
    'warning-subtle-fg': string;
    'warning-border': string;
    'warning-solid-bg': string;
    'warning-solid-fg': string;
    
    // Error/Destructive
    'error': string;
    'error-subtle-bg': string;
    'error-subtle-fg': string;
    'error-border': string;
    'error-solid-bg': string;
    'error-solid-fg': string;
    
    // Info
    'info': string;
    'info-subtle-bg': string;
    'info-subtle-fg': string;
    'info-border': string;
    'info-solid-bg': string;
    'info-solid-fg': string;
    
    // UI
    'ring': string;
    'input-bg': string;
    'input-border': string;
    'input-focus-border': string;
    
    // Data Visualization - グラフ用カラーパレット
    'chart-1': string;
    'chart-2': string;
    'chart-3': string;
    'chart-4': string;
    'chart-5': string;
    'chart-6': string;
    'chart-7': string;
    'chart-8': string;
  };
}

// デフォルトテーマ（Navy Corporate）
export const defaultTheme: ColorTheme = {
  name: 'Navy Corporate',
  tokens: {
    // ネイビーに合わせたテキストコントラスト
    'font-default': 'oklch(0.18 0.006 240)',       // わずかにネイビーみのある黒
    'font-muted': 'oklch(0.48 0.005 240)', 
    'font-disabled': 'oklch(0.68 0.003 240)',
    
    // 格式高い背景
    'surface-default': 'oklch(0.997 0.0005 240)',  
    'surface-raised': 'oklch(1 0 0)',
    'surface-overlay': 'oklch(0.990 0.001 240)',
    'surface-selection': 'oklch(0.58 0.20 240 / 8%)',
    
    // ネイビー系フィボナッチ階層
    'border': 'oklch(0.927 0.004 240)',
    'border-subtle': 'oklch(0.967 0.003 240)',
    'border-strong': 'oklch(0.854 0.008 240)',
    
    // 伝統的なネイビー（権威と格式）
    'primary': 'oklch(0.58 0.20 240)',             // L*58（コーポレートネイビー）
    'primary-hover': 'oklch(0.518 0.20 240)',      
    'primary-active': 'oklch(0.459 0.20 240)',     
    'primary-foreground': 'oklch(1 0 0)',
    'primary-subtle': 'oklch(0.978 0.015 240)',    
    'primary-subtle-hover': 'oklch(0.961 0.024 240)',
    'primary-subtle-foreground': 'oklch(0.58 0.20 240)',
    
    // ネイビーと調和するニュートラル
    'secondary': 'oklch(0.937 0.003 240)',
    'secondary-hover': 'oklch(0.899 0.003 240)',
    'secondary-active': 'oklch(0.854 0.003 240)',
    'secondary-foreground': 'oklch(0.15 0 0)',
    'secondary-subtle': 'oklch(0.987 0.002 240)',
    'secondary-subtle-hover': 'oklch(0.977 0.002 240)',
    'secondary-subtle-foreground': 'oklch(0.464 0.003 240)',
    
    // 一般的なセマンティックカラー（彩度0.20で統一）
    'success': 'oklch(0.62 0.20 150)',             // 150°（Tailwind Green準拠）
    'success-subtle-bg': 'oklch(0.970 0.024 150)',
    'success-subtle-fg': 'oklch(0.42 0.16 150)',
    'success-border': 'oklch(0.854 0.13 150)',
    'success-solid-bg': 'oklch(0.62 0.20 150)',
    'success-solid-fg': 'oklch(1 0 0)',
    
    'warning': 'oklch(0.68 0.20 70)',              // 70°（Tailwind Amber準拠）
    'warning-subtle-bg': 'oklch(0.970 0.024 70)',
    'warning-subtle-fg': 'oklch(0.48 0.16 70)',
    'warning-border': 'oklch(0.881 0.13 70)',
    'warning-solid-bg': 'oklch(0.68 0.20 70)',
    'warning-solid-fg': 'oklch(0.24 0.06 35)',
    
    'error': 'oklch(0.60 0.20 25)',               // 25°（Tailwind Red準拠）
    'error-subtle-bg': 'oklch(0.970 0.024 25)',
    'error-subtle-fg': 'oklch(0.40 0.16 25)',
    'error-border': 'oklch(0.854 0.13 25)',
    'error-solid-bg': 'oklch(0.60 0.20 25)',
    'error-solid-fg': 'oklch(1 0 0)',
    
    'info': 'oklch(0.64 0.20 200)',               // 200°（水色）
    'info-subtle-bg': 'oklch(0.970 0.024 200)',
    'info-subtle-fg': 'oklch(0.46 0.16 200)',
    'info-border': 'oklch(0.881 0.13 200)',
    'info-solid-bg': 'oklch(0.64 0.20 200)',
    'info-solid-fg': 'oklch(1 0 0)',
    
    // UI要素（ネイビー統一）
    'ring': 'oklch(0.58 0.20 240 / 24%)',
    'input-bg': 'oklch(1 0 0)',
    'input-border': 'oklch(0.927 0.005 240)',
    'input-focus-border': 'oklch(0.58 0.20 240)',
    
    // Data Visualization - ネイビーグラデーションパレット
    'chart-1': 'oklch(0.58 0.20 240)',      // コーポレートネイビー
    'chart-2': 'oklch(0.62 0.18 230)',      // ライトネイビー
    'chart-3': 'oklch(0.518 0.20 250)',     // ダークネイビー
    'chart-4': 'oklch(0.58 0.18 220)',      // ロイヤルブルー
    'chart-5': 'oklch(0.58 0.16 260)',      // インディゴ
    'chart-6': 'oklch(0.545 0.14 210)',     // ディープブルー
    'chart-7': 'oklch(0.615 0.12 270)',     // ラベンダーブルー
    'chart-8': 'oklch(0.472 0.006 240)',    // ネイビーグレー
  },
};

// プリセットテーマ
export const themes: ColorTheme[] = [
  defaultTheme,
  // Navy Corporate (Bright Semantics) - セマンティックカラーのsubtle文字色を明るくしたバージョン
  {
    name: 'Navy Corporate (Bright)',
    tokens: {
      ...defaultTheme.tokens,
      // さらに鮮やかで明るいセマンティックカラーのsubtle文字色（彩度を大幅に強化）
      'success-subtle-fg': 'oklch(0.60 0.28 150)',     // 元: 0.42/0.16 → 0.60/0.28 (さらに明るく鮮やかに)
      'warning-subtle-fg': 'oklch(0.64 0.28 70)',      // 元: 0.48/0.16 → 0.64/0.28 (さらに明るく鮮やかに)
      'error-subtle-fg': 'oklch(0.57 0.28 25)',        // 元: 0.40/0.16 → 0.57/0.28 (さらに明るく鮮やかに)
      'info-subtle-fg': 'oklch(0.62 0.28 200)',        // 元: 0.46/0.16 → 0.62/0.28 (さらに明るく鮮やかに)
    },
  },
];
