import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeProvider';
import { Button } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/common/Card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { OklchColorEditor } from './OklchColorEditor';
import type { ColorTheme, ThemeTokens } from '@/styles/tokens';
import * as Icons from 'lucide-react';

const { Palette, X, Moon, Sun, ChevronRight, ChevronLeft } = Icons;

export const FloatingThemePanel: React.FC = () => {
  const { currentTheme, isDarkMode, availableThemes, setTheme, toggleDarkMode, setCustomTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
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
    if (Object.keys(customColors).length === 0) return;

    const themeName = customThemeName || `${currentTheme.name} (カスタム)`;
    const newTheme: ColorTheme = {
      name: themeName,
      tokens: {
        ...currentTheme.tokens,
        ...customColors,
      },
    };

    setCustomTheme(newTheme);
    setCustomColors({});
  };

  const colorInputs: Array<{ key: keyof ThemeTokens; label: string }> = [
    { key: 'primary', label: 'プライマリー' },
    { key: 'primary-subtle', label: 'プライマリー（淡）' },
    { key: 'secondary', label: 'セカンダリー' },
    { key: 'secondary-subtle', label: 'セカンダリー（淡）' },
    { key: 'surface-default', label: '背景' },
    { key: 'font-default', label: 'テキスト' },
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow z-50"
        title="テーマ設定を開く"
      >
        <Palette className="h-5 w-5" />
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${
        isMinimized ? 'w-64' : 'w-96'
      }`}
    >
      <Card className="shadow-xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Palette className="h-4 w-4" />
              テーマ設定
            </CardTitle>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setIsMinimized(!isMinimized)}
              >
                {isMinimized ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        {!isMinimized && (
          <CardContent className="space-y-4 max-h-[600px] overflow-y-auto">
            {/* プリセットテーマ */}
            <div className="space-y-2">
              <Label htmlFor="floating-theme-select" className="text-sm">プリセット</Label>
              <Select
                value={currentTheme.name}
                onValueChange={(value) => {
                  const theme = availableThemes.find(t => t.name === value);
                  if (theme) setTheme(theme);
                }}
              >
                <SelectTrigger id="floating-theme-select" className="h-8">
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

            {/* ダークモード */}
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <Label htmlFor="floating-dark-mode" className="text-sm">ダークモード</Label>
                {isDarkMode ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              </div>
              <Switch
                id="floating-dark-mode"
                checked={isDarkMode}
                onCheckedChange={toggleDarkMode}
              />
            </div>

            {/* OKLCHカラーエディター */}
            <div className="space-y-4 pt-2">
              <h4 className="text-sm font-medium">カラー調整</h4>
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

            {/* カスタムテーマ名と適用ボタン */}
            <div className="space-y-2 pt-2">
              <input
                type="text"
                value={customThemeName}
                onChange={(e) => setCustomThemeName(e.target.value)}
                placeholder="カスタムテーマ名 (オプション)"
                className="w-full px-3 py-1.5 text-sm border rounded-md"
              />
              <Button
                onClick={applyCustomColors}
                disabled={Object.keys(customColors).length === 0}
                className="w-full h-8 text-sm"
              >
                変更を適用
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
};