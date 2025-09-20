import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeProvider';
import { Button } from '@/components/common';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/common/Card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { OklchColorEditor } from './OklchColorEditor';
import type { ColorTheme, ThemeTokens } from '@/styles/tokens';
import * as Icons from 'lucide-react';
const { Palette, Moon, Sun, Download, Upload } = Icons;

export const ThemeCustomizer: React.FC = () => {
  const { currentTheme, isDarkMode, availableThemes, setTheme, toggleDarkMode, setCustomTheme } = useTheme();
  const [customColors, setCustomColors] = useState<Partial<ThemeTokens>>({});
  const [customThemeName, setCustomThemeName] = useState('');
  
  // テーマが変更されたらカスタムカラーをリセット
  React.useEffect(() => {
    setCustomColors({});
  }, [currentTheme.name]);

  const handleColorChange = (key: keyof ThemeTokens) => (value: string) => {
    setCustomColors((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const applyCustomColors = () => {
    if (!customThemeName) {
      alert('カスタムテーマ名を入力してください');
      return;
    }

    const newTheme: ColorTheme = {
      name: customThemeName,
      tokens: {
        ...currentTheme.tokens,
        ...customColors,
      },
    };

    setCustomTheme(newTheme);
    setCustomColors({});
    setCustomThemeName('');
  };

  const exportTheme = () => {
    const themeData = {
      name: currentTheme.name,
      tokens: currentTheme.tokens,
      isDarkMode,
    };
    const blob = new Blob([JSON.stringify(themeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `theme-${currentTheme.name.toLowerCase().replace(/\s/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importTheme = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const themeData = JSON.parse(content);
        if (themeData.name && (themeData.tokens || themeData.colors)) {
          setCustomTheme({
            name: themeData.name,
            tokens: themeData.tokens || themeData.colors,
          });
        }
      } catch (error) {
        console.error('テーマのインポートに失敗しました:', error);
        alert('無効なテーマファイルです');
      }
    };
    reader.readAsText(file);
  };

  const colorInputs: Array<{ key: keyof ThemeTokens; label: string }> = [
    { key: 'primary', label: 'プライマリー' },
    { key: 'primary-subtle', label: 'プライマリー（淡）' },
    { key: 'secondary', label: 'セカンダリー' },
    { key: 'secondary-subtle', label: 'セカンダリー（淡）' },
    { key: 'surface-default', label: '背景' },
    { key: 'font-default', label: 'テキスト' },
    { key: 'error-solid-bg', label: 'エラー' },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            テーマカスタマイザー
          </CardTitle>
          <CardDescription>
            デザイントークンをリアルタイムでカスタマイズして、UIの見た目を調整できます
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* プリセットテーマセレクター */}
          <div className="space-y-2">
            <Label htmlFor="theme-select">プリセットテーマ</Label>
            <Select value={currentTheme.name} onValueChange={(value) => {
              const theme = availableThemes.find(t => t.name === value);
              if (theme) setTheme(theme);
            }}>
              <SelectTrigger id="theme-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {availableThemes.map((theme) => (
                  <SelectItem key={theme.name} value={theme.name}>
                    {theme.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* ダークモードトグル */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label htmlFor="dark-mode">ダークモード</Label>
              {isDarkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </div>
            <Switch
              id="dark-mode"
              checked={isDarkMode}
              onCheckedChange={toggleDarkMode}
            />
          </div>

          {/* OKLCHカラー設定 */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">カラー調整（OKLCHスライダー）</h3>
            {colorInputs.map(({ key, label }) => (
              <div key={key} className="border rounded-lg p-3">
                <OklchColorEditor
                  initialColor={customColors[key] || currentTheme.tokens[key]}
                  label={label}
                  onColorChange={handleColorChange(key)}
                />
              </div>
            ))}
          </div>

          {/* カスタムテーマ適用 */}
          <div className="space-y-2">
            <Label htmlFor="theme-name">カスタムテーマ名</Label>
            <div className="flex gap-2">
              <input
                id="theme-name"
                type="text"
                value={customThemeName}
                onChange={(e) => setCustomThemeName(e.target.value)}
                placeholder="例: My Custom Theme"
                className="flex-1 px-3 py-2 border rounded-md"
              />
              <Button onClick={applyCustomColors} disabled={!customThemeName || Object.keys(customColors).length === 0}>
                適用
              </Button>
            </div>
          </div>

          {/* インポート/エクスポート */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={exportTheme} className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              エクスポート
            </Button>
            <label className="flex-1">
              <Button variant="outline" className="w-full" asChild>
                <span>
                  <Upload className="h-4 w-4 mr-2" />
                  インポート
                </span>
              </Button>
              <input
                type="file"
                accept="application/json"
                onChange={importTheme}
                className="hidden"
              />
            </label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};