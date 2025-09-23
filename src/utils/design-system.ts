/**
 * フォームビルダー用デザインシステムトークン
 * プロフェッショナルなtoBダッシュボード向け統一デザイン
 */

import { cn } from "@/lib/utils";

// =================================
// タイポグラフィ
// =================================

/**
 * 階層的タイポグラフィシステム（Neutral-First準拠）
 * tokens.css定義のタイポスケールとセマンティックカラーを使用
 */
export const typography = {
  // 見出し（明確な情報階層）
  pageTitle: cn(
    'text-[color:var(--color-n08)]',
    'text-[length:var(--text-page-title-size)]',
    'leading-[var(--text-page-title-height)]',
    'font-[var(--text-page-title-weight)]'
  ),
  sectionTitle: cn(
    'text-[color:var(--color-n08)]',
    'text-[length:var(--text-section-title-size)]',
    'leading-[var(--text-section-title-height)]',
    'font-[var(--text-section-title-weight)]'
  ),
  subsectionTitle: cn(
    'text-[color:var(--color-n07)]',
    'text-[length:var(--text-sub-title-size)]',
    'leading-[var(--text-sub-title-height)]',
    'font-[var(--text-sub-title-weight)]'
  ),
  
  // 本文
  body: cn(
    'text-[color:var(--color-n07)]',
    'text-[length:var(--text-body-size)]',
    'leading-[var(--text-body-height)]',
    'font-[var(--text-body-weight)]'
  ),
  bodySecondary: cn(
    'text-[color:var(--color-n06)]',
    'text-[length:var(--text-body-size)]',
    'leading-[var(--text-body-height)]',
    'font-[var(--text-body-weight)]'
  ),
  caption: cn(
    'text-[color:var(--color-n05)]',
    'text-[length:var(--text-caption-size)]',
    'leading-[var(--text-caption-height)]',
    'font-[var(--text-caption-weight)]'
  ),
} as const;