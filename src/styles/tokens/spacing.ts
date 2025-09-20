// Spacing Design Tokens - ユースケース別定義
// 4px基準で一貫性のあるスペーシングシステム

export const spacing = {
  // カード内のスペーシング
  card: {
    padding: '1.5rem',       // 24px - カード全体のパディング
    headerPadding: '1.5rem', // 24px - ヘッダーパディング
    bodyPadding: '1.5rem',   // 24px - ボディパディング
    footerPadding: '1.5rem', // 24px - フッターパディング
    gap: '1rem',             // 16px - 要素間のギャップ
    compact: {
      padding: '1rem',       // 16px - コンパクトカード
      gap: '0.75rem',        // 12px
    },
    spacious: {
      padding: '2rem',       // 32px - 広々としたカード
      gap: '1.5rem',         // 24px
    },
  },

  // ボタンのスペーシング
  button: {
    paddingX: '1.25rem',     // 20px - 水平パディング
    paddingY: '0.625rem',    // 10px - 垂直パディング
    gap: '0.5rem',           // 8px - アイコンとテキストの間隔
    small: {
      paddingX: '1rem',      // 16px
      paddingY: '0.5rem',    // 8px
    },
    large: {
      paddingX: '1.5rem',    // 24px
      paddingY: '0.75rem',   // 12px
    },
  },

  // 入力フィールドのスペーシング
  input: {
    paddingX: '1rem',        // 16px - 水平パディング
    paddingY: '0.625rem',    // 10px - 垂直パディング
    gap: '0.5rem',           // 8px - ラベルとの間隔
    helperTextMarginTop: '0.375rem', // 6px - ヘルパーテキストの上マージン
  },

  // フォームのスペーシング
  form: {
    fieldGap: '1.5rem',      // 24px - フィールド間の間隔
    sectionGap: '2rem',      // 32px - セクション間の間隔
    labelGap: '0.5rem',      // 8px - ラベルと入力の間隔
  },

  // リスト/グリッドのスペーシング
  list: {
    itemGap: '0.75rem',      // 12px - アイテム間の間隔
    itemPadding: '1rem',     // 16px - アイテムのパディング
    dense: {
      itemGap: '0.5rem',     // 8px
      itemPadding: '0.75rem', // 12px
    },
    comfortable: {
      itemGap: '1rem',       // 16px
      itemPadding: '1.25rem', // 20px
    },
  },

  // グリッドのスペーシング
  grid: {
    gap: '1.5rem',           // 24px - デフォルトギャップ
    small: '1rem',           // 16px
    large: '2rem',           // 32px
  },

  // モーダル/ダイアログのスペーシング
  modal: {
    padding: '2rem',         // 32px - モーダル全体のパディング
    headerPadding: '1.5rem', // 24px - ヘッダーパディング
    bodyPadding: '1.5rem',   // 24px - ボディパディング
    footerPadding: '1.5rem', // 24px - フッターパディング
    gap: '1.5rem',           // 24px - セクション間のギャップ
  },

  // ページレイアウトのスペーシング
  page: {
    margin: '2rem',          // 32px - ページマージン
    sectionGap: '3rem',      // 48px - セクション間の間隔
    containerPadding: '2rem', // 32px - コンテナパディング
    mobile: {
      margin: '1rem',        // 16px
      sectionGap: '2rem',    // 32px
      containerPadding: '1rem', // 16px
    },
  },

  // サイドバーのスペーシング
  sidebar: {
    padding: '1rem',         // 16px - サイドバーパディング
    itemPadding: '0.75rem 1rem', // 12px 16px - アイテムパディング
    groupGap: '1.5rem',      // 24px - グループ間の間隔
    itemGap: '0.25rem',      // 4px - アイテム間の間隔
  },

  // ナビゲーションのスペーシング
  navigation: {
    height: '4rem',          // 64px - ナビゲーション高さ
    padding: '1rem 2rem',    // 16px 32px - パディング
    itemGap: '2rem',         // 32px - アイテム間の間隔
    mobile: {
      height: '3.5rem',      // 56px
      padding: '1rem',       // 16px
      itemGap: '1rem',       // 16px
    },
  },

  // テーブルのスペーシング
  table: {
    cellPadding: '1rem',     // 16px - セルパディング
    rowGap: '0',             // 0 - 行間のギャップ
    headerPadding: '1rem',   // 16px - ヘッダーパディング
    dense: {
      cellPadding: '0.5rem', // 8px
    },
    comfortable: {
      cellPadding: '1.25rem', // 20px
    },
  },

  // スタック（垂直配置）のスペーシング
  stack: {
    xs: '0.25rem',           // 4px
    sm: '0.5rem',            // 8px
    md: '1rem',              // 16px
    lg: '1.5rem',            // 24px
    xl: '2rem',              // 32px
  },

  // インライン（水平配置）のスペーシング
  inline: {
    xs: '0.25rem',           // 4px
    sm: '0.5rem',            // 8px
    md: '1rem',              // 16px
    lg: '1.5rem',            // 24px
  },
} as const;

export type SpacingToken = typeof spacing;