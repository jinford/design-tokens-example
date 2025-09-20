import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ColorTheme } from '@/styles/tokens';
import { themes, defaultTheme, applyTheme, saveTheme, loadTheme } from '@/styles/tokens';

interface ThemeContextType {
  currentTheme: ColorTheme;
  isDarkMode: boolean;
  availableThemes: ColorTheme[];
  setTheme: (theme: ColorTheme) => void;
  toggleDarkMode: () => void;
  setCustomTheme: (theme: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<ColorTheme>(defaultTheme);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [availableThemes, setAvailableThemes] = useState<ColorTheme[]>(themes);

  useEffect(() => {
    // 保存されたテーマを読み込み
    const { theme, isDark } = loadTheme();
    if (theme) {
      setCurrentTheme(theme);
      setIsDarkMode(isDark);
    } else {
      // システムのダークモード設定を確認
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(prefersDark);
    }
  }, []);

  useEffect(() => {
    // テーマを適用
    applyTheme(currentTheme, isDarkMode);
    saveTheme(currentTheme, isDarkMode);
  }, [currentTheme, isDarkMode]);

  const setTheme = (theme: ColorTheme) => {
    setCurrentTheme(theme);
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const setCustomTheme = (theme: ColorTheme) => {
    // カスタムテーマを追加
    const existingThemeIndex = availableThemes.findIndex(t => t.name === theme.name);
    if (existingThemeIndex > -1) {
      // 既存のテーマを更新
      const updatedThemes = [...availableThemes];
      updatedThemes[existingThemeIndex] = theme;
      setAvailableThemes(updatedThemes);
    } else {
      // 新しいテーマを追加
      setAvailableThemes([...availableThemes, theme]);
    }
    setCurrentTheme(theme);
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        isDarkMode,
        availableThemes,
        setTheme,
        toggleDarkMode,
        setCustomTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};