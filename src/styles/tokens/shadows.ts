// Shadow/Elevation Design Tokens - ユースケース別定義
// プロフェッショナルな深度階層のためのエレベーションシステム

export const shadows = {
  // カードの影
  card: {
    default: '0 1px 3px 0 oklch(0 0 0 / 0.1), 0 1px 2px -1px oklch(0 0 0 / 0.06)',  // 標準カード
    hover: '0 4px 6px -1px oklch(0 0 0 / 0.1), 0 2px 4px -2px oklch(0 0 0 / 0.06)',  // ホバー時
    active: '0 1px 2px 0 oklch(0 0 0 / 0.05)',  // アクティブ時（押下）
    raised: '0 10px 15px -3px oklch(0 0 0 / 0.1), 0 4px 6px -4px oklch(0 0 0 / 0.05)',  // 浮き上がったカード
  },

  // ボタンの影
  button: {
    default: 'none',  // フラットボタン
    raised: '0 1px 2px 0 oklch(0 0 0 / 0.05)',  // 立体的なボタン
    hover: '0 2px 4px 0 oklch(0 0 0 / 0.1)',  // ホバー時
    active: 'inset 0 1px 2px 0 oklch(0 0 0 / 0.06)',  // 押下時（内側の影）
    floating: '0 4px 6px -1px oklch(0 0 0 / 0.1), 0 2px 4px -2px oklch(0 0 0 / 0.06)',  // FABボタン
  },

  // 入力フィールドの影
  input: {
    default: 'inset 0 1px 2px 0 oklch(0 0 0 / 0.05)',  // 内側の微細な影
    focus: '0 0 0 3px oklch(0.65 0.17 237 / 0.1)',  // フォーカスリング
    error: '0 0 0 3px oklch(0.55 0.24 25 / 0.1)',  // エラー時のリング
    disabled: 'none',  // 無効時
  },

  // ドロップダウン/ポップオーバーの影
  dropdown: {
    default: '0 10px 15px -3px oklch(0 0 0 / 0.1), 0 4px 6px -4px oklch(0 0 0 / 0.05)',  // 標準
    large: '0 20px 25px -5px oklch(0 0 0 / 0.1), 0 8px 10px -6px oklch(0 0 0 / 0.05)',  // 大きいメニュー
  },

  // モーダル/ダイアログの影
  modal: {
    default: '0 25px 50px -12px oklch(0 0 0 / 0.25)',  // 標準モーダル
    backdrop: 'none',  // バックドロップ自体には影なし
  },

  // ツールチップの影
  tooltip: {
    default: '0 4px 6px -1px oklch(0 0 0 / 0.1), 0 2px 4px -2px oklch(0 0 0 / 0.06)',
  },

  // ナビゲーション/ヘッダーの影
  navigation: {
    default: '0 1px 3px 0 oklch(0 0 0 / 0.1)',  // 下部の微細な影
    raised: '0 2px 4px 0 oklch(0 0 0 / 0.06)',  // 浮き上がったナビゲーション
    sticky: '0 4px 6px -1px oklch(0 0 0 / 0.1)',  // スクロール時のスティッキーヘッダー
  },

  // サイドバーの影
  sidebar: {
    default: '1px 0 3px 0 oklch(0 0 0 / 0.05)',  // 右側の微細な影
    overlay: '0 0 15px 0 oklch(0 0 0 / 0.1)',  // オーバーレイサイドバー
  },

  // テーブルの影
  table: {
    header: '0 1px 2px 0 oklch(0 0 0 / 0.05)',  // ヘッダー行の影
    hover: '0 1px 3px 0 oklch(0 0 0 / 0.1)',  // ホバー時の行
  },

  // パネル/セクションの影
  panel: {
    default: '0 1px 3px 0 oklch(0 0 0 / 0.1), 0 1px 2px -1px oklch(0 0 0 / 0.06)',
    inset: 'inset 0 2px 4px 0 oklch(0 0 0 / 0.06)',  // 凹んだパネル
  },

  // 汎用エレベーションレベル（Material Design風）
  elevation: {
    '0': 'none',
    '1': '0 1px 2px 0 oklch(0 0 0 / 0.05)',  // わずかな影
    '2': '0 1px 3px 0 oklch(0 0 0 / 0.1), 0 1px 2px -1px oklch(0 0 0 / 0.06)',  // カード標準
    '3': '0 4px 6px -1px oklch(0 0 0 / 0.1), 0 2px 4px -2px oklch(0 0 0 / 0.06)',  // ホバー
    '4': '0 10px 15px -3px oklch(0 0 0 / 0.1), 0 4px 6px -4px oklch(0 0 0 / 0.05)',  // ドロップダウン
    '5': '0 20px 25px -5px oklch(0 0 0 / 0.1), 0 8px 10px -6px oklch(0 0 0 / 0.05)',  // モーダル
    '6': '0 25px 50px -12px oklch(0 0 0 / 0.25)',  // 最高エレベーション
  },

  // ダークモード用の影（より強いコントラスト）
  dark: {
    card: {
      default: '0 1px 3px 0 oklch(0 0 0 / 0.3), 0 1px 2px -1px oklch(0 0 0 / 0.2)',
      hover: '0 4px 6px -1px oklch(0 0 0 / 0.3), 0 2px 4px -2px oklch(0 0 0 / 0.2)',
    },
    dropdown: {
      default: '0 10px 15px -3px oklch(0 0 0 / 0.3), 0 4px 6px -4px oklch(0 0 0 / 0.25)',
    },
    modal: {
      default: '0 25px 50px -12px oklch(0 0 0 / 0.5)',
    },
    elevation: {
      '0': 'none',
      '1': '0 1px 2px 0 oklch(0 0 0 / 0.25)',
      '2': '0 1px 3px 0 oklch(0 0 0 / 0.3), 0 1px 2px -1px oklch(0 0 0 / 0.2)',
      '3': '0 4px 6px -1px oklch(0 0 0 / 0.3), 0 2px 4px -2px oklch(0 0 0 / 0.2)',
      '4': '0 10px 15px -3px oklch(0 0 0 / 0.3), 0 4px 6px -4px oklch(0 0 0 / 0.25)',
      '5': '0 20px 25px -5px oklch(0 0 0 / 0.3), 0 8px 10px -6px oklch(0 0 0 / 0.25)',
      '6': '0 25px 50px -12px oklch(0 0 0 / 0.5)',
    },
  },
} as const;

export type ShadowToken = typeof shadows;