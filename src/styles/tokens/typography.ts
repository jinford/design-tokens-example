export type FontSize = {
  size: string;
  lineHeight: string;
  letterSpacing?: string;
  weight?: string;
};

export type Typography = {
  xs: FontSize;
  sm: FontSize;
  base: FontSize;
  lg: FontSize;
  xl: FontSize;
  '2xl': FontSize;
  '3xl': FontSize;
  '4xl': FontSize;
  '5xl': FontSize;
  '6xl': FontSize;
  '7xl': FontSize;
  '8xl': FontSize;
  '9xl': FontSize;
};

export const typography: Typography = {
  xs: {
    size: '0.75rem',
    lineHeight: '1rem',
  },
  sm: {
    size: '0.875rem',
    lineHeight: '1.25rem',
  },
  base: {
    size: '1rem',
    lineHeight: '1.5rem',
  },
  lg: {
    size: '1.125rem',
    lineHeight: '1.75rem',
  },
  xl: {
    size: '1.25rem',
    lineHeight: '1.75rem',
  },
  '2xl': {
    size: '1.5rem',
    lineHeight: '2rem',
  },
  '3xl': {
    size: '1.875rem',
    lineHeight: '2.25rem',
  },
  '4xl': {
    size: '2.25rem',
    lineHeight: '2.5rem',
  },
  '5xl': {
    size: '3rem',
    lineHeight: '1',
  },
  '6xl': {
    size: '3.75rem',
    lineHeight: '1',
  },
  '7xl': {
    size: '4.5rem',
    lineHeight: '1',
  },
  '8xl': {
    size: '6rem',
    lineHeight: '1',
  },
  '9xl': {
    size: '8rem',
    lineHeight: '1',
  },
};

export const fontWeights = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const;

export const fontFamilies = {
  sans: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
  serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
} as const;