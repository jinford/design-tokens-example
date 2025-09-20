import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import * as Icons from 'lucide-react';

export const ColorTokenShowcase: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>カラートークン ショーケース</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {/* Neutral系 */}
          <section>
            <h3 className="text-lg font-semibold mb-4">Neutral（中立：土台）</h3>
            
            <div className="space-y-4">
              {/* テキスト */}
              <div>
                <h4 className="text-sm font-medium mb-2">テキスト</h4>
                <div className="space-y-2">
                  <p className="text-font-default">本文/通常テキスト（font-default）</p>
                  <p className="text-font-muted">補助文・説明文（font-muted）</p>
                  <p className="text-font-disabled">無効化されたテキスト（font-disabled）</p>
                </div>
              </div>
              
              {/* 背景 */}
              <div>
                <h4 className="text-sm font-medium mb-2">背景</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-surface-default border border-border rounded">
                    surface-default（ページ背景）
                  </div>
                  <div className="p-3 bg-surface-raised border border-border rounded">
                    surface-raised（カード背景）
                  </div>
                  <div className="p-3 bg-surface-overlay border border-border rounded">
                    surface-overlay（淡い背景）
                  </div>
                </div>
              </div>
              
              {/* 罫線 */}
              <div>
                <h4 className="text-sm font-medium mb-2">罫線</h4>
                <div className="space-y-2">
                  <div className="p-3 border border-border-subtle rounded">
                    border-subtle（薄い罫線）
                  </div>
                  <div className="p-3 border border-border rounded">
                    border（通常の罫線）
                  </div>
                  <div className="p-3 border-2 border-border-strong rounded">
                    border-strong（強い罫線）
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Primary/Secondary */}
          <section>
            <h3 className="text-lg font-semibold mb-4">Primary & Secondary</h3>
            
            <div className="space-y-4">
              {/* Primary */}
              <div>
                <h4 className="text-sm font-medium mb-2">Primary</h4>
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary-hover active:bg-primary-active">
                    Solid Primary
                  </button>
                  <button className="px-4 py-2 bg-primary-subtle text-primary-subtle-foreground rounded hover:bg-primary-subtle-hover">
                    <Icons.Heart className="inline-block w-4 h-4 mr-1" />
                    Subtle Primary
                  </button>
                  <button className="px-4 py-2 border border-primary text-primary rounded hover:bg-primary-subtle">
                    Outline Primary
                  </button>
                </div>
              </div>
              
              {/* Secondary */}
              <div>
                <h4 className="text-sm font-medium mb-2">Secondary</h4>
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded hover:bg-secondary-hover active:bg-secondary-active">
                    Solid Secondary
                  </button>
                  <button className="px-4 py-2 bg-secondary-subtle text-secondary-subtle-foreground rounded hover:bg-secondary-subtle-hover">
                    <Icons.Star className="inline-block w-4 h-4 mr-1" />
                    Subtle Secondary
                  </button>
                  <button className="px-4 py-2 border border-secondary text-secondary-subtle-foreground rounded hover:bg-secondary-subtle">
                    Outline Secondary
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Semantic系 */}
          <section>
            <h3 className="text-lg font-semibold mb-4">Semantic（状態）</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Success */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Success</h4>
                <div className="flex items-center gap-1 text-success">
                  <Icons.CheckCircle className="w-4 h-4" />
                  <span className="text-sm">Direct Text</span>
                </div>
                <div className="px-2 py-1 bg-success-subtle-bg text-success-subtle-fg rounded text-sm">
                  Subtle Badge
                </div>
                <button className="w-full px-3 py-1.5 bg-success-solid-bg text-success-solid-fg rounded text-sm hover:opacity-90">
                  Solid Button
                </button>
                <button className="w-full px-3 py-1.5 border border-success-border text-success rounded text-sm hover:bg-success-subtle-bg">
                  Outline
                </button>
              </div>
              
              {/* Warning */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Warning</h4>
                <div className="flex items-center gap-1 text-warning">
                  <Icons.AlertTriangle className="w-4 h-4" />
                  <span className="text-sm">Direct Text</span>
                </div>
                <div className="px-2 py-1 bg-warning-subtle-bg text-warning-subtle-fg rounded text-sm">
                  Subtle Badge
                </div>
                <button className="w-full px-3 py-1.5 bg-warning-solid-bg text-warning-solid-fg rounded text-sm hover:opacity-90">
                  Solid Button
                </button>
                <button className="w-full px-3 py-1.5 border border-warning-border text-warning rounded text-sm hover:bg-warning-subtle-bg">
                  Outline
                </button>
              </div>
              
              {/* Error */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Error</h4>
                <div className="flex items-center gap-1 text-error">
                  <Icons.XCircle className="w-4 h-4" />
                  <span className="text-sm">Direct Text</span>
                </div>
                <div className="px-2 py-1 bg-error-subtle-bg text-error-subtle-fg rounded text-sm">
                  Subtle Badge
                </div>
                <button className="w-full px-3 py-1.5 bg-error-solid-bg text-error-solid-fg rounded text-sm hover:opacity-90">
                  Solid Button
                </button>
                <button className="w-full px-3 py-1.5 border border-error-border text-error rounded text-sm hover:bg-error-subtle-bg">
                  Outline
                </button>
              </div>
              
              {/* Info */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium">Info</h4>
                <div className="flex items-center gap-1 text-info">
                  <Icons.Info className="w-4 h-4" />
                  <span className="text-sm">Direct Text</span>
                </div>
                <div className="px-2 py-1 bg-info-subtle-bg text-info-subtle-fg rounded text-sm">
                  Subtle Badge
                </div>
                <button className="w-full px-3 py-1.5 bg-info-solid-bg text-info-solid-fg rounded text-sm hover:opacity-90">
                  Solid Button
                </button>
                <button className="w-full px-3 py-1.5 border border-info-border text-info rounded text-sm hover:bg-info-subtle-bg">
                  Outline
                </button>
              </div>
            </div>
          </section>

          {/* UI要素 */}
          <section>
            <h3 className="text-lg font-semibold mb-4">UI要素</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">インプット</h4>
                <div className="space-y-2">
                  <input 
                    type="text" 
                    placeholder="通常のインプット"
                    className="w-full px-3 py-2 bg-input-bg border border-input-border rounded focus:border-input-focus-border focus:ring-1 focus:ring-ring outline-none"
                  />
                  <input 
                    type="text" 
                    placeholder="フォーカス時（クリックしてください）"
                    className="w-full px-3 py-2 bg-input-bg border border-input-border rounded focus:border-input-focus-border focus:ring-2 focus:ring-ring outline-none"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </CardContent>
    </Card>
  );
};