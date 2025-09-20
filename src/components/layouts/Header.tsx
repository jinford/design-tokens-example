import React from 'react';
import { Button } from '@/components/common';
import * as Icons from 'lucide-react';
const { Bell, Search, User, Settings, Moon, Sun } = Icons;
import { useTheme } from '@/contexts/ThemeProvider';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title = 'ダッシュボード' }) => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <header className="h-16 border-b bg-surface-raised px-6 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <h1 className="text-xl font-semibold">{title}</h1>
        
        {/* 検索バー */}
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="検索..."
            className="w-full pl-10 pr-4 py-2 bg-muted/50 rounded-lg border border-input focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* ダークモードトグル */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>

        {/* 通知 */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
        </Button>

        {/* 設定 */}
        <Button variant="ghost" size="icon">
          <Settings className="h-4 w-4" />
        </Button>

        {/* ユーザーアバター */}
        <Button variant="ghost" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-4 w-4" />
          </div>
          <span className="text-sm hidden md:block">管理者</span>
        </Button>
      </div>
    </header>
  );
};