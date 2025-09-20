import React, { useState } from 'react';
import { Button } from '@/components/common';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';
const {
  LayoutDashboard,
  Users,
  Mail,
  Settings,
  Target,
  BarChart3,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  LogOut,
  User,
  Zap,
  MessageSquare,
  Globe,
  UserCheck,
} = Icons;

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'ダッシュボード',
    icon: LayoutDashboard,
    href: '#dashboard',
  },
  {
    id: 'contacts',
    label: 'コンタクト',
    icon: Users,
    href: '#contacts',
  },
  {
    id: 'campaigns',
    label: 'キャンペーン',
    icon: Mail,
    href: '#campaigns',
  },
  {
    id: 'automation',
    label: 'オートメーション',
    icon: Zap,
    href: '#automation',
  },
  {
    id: 'analytics',
    label: 'アナリティクス',
    icon: BarChart3,
    href: '#analytics',
  },
  {
    id: 'segments',
    label: 'セグメント',
    icon: Target,
    href: '#segments',
  },
  {
    id: 'settings',
    label: '設定',
    icon: Settings,
    href: '#settings',
  },
];

interface SidebarProps {
  onMenuClick?: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onMenuClick }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [activeItem, setActiveItem] = useState('dashboard');

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    onMenuClick?.(id);
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActive = activeItem === item.id;
    const Icon = item.icon;

    return (
      <div key={item.id}>
        <button
          className={cn(
            'w-full flex items-center gap-3 px-4 py-2.5 text-base rounded-lg transition-colors',
            'hover:bg-accent hover:text-accent-foreground',
            isActive && 'bg-accent text-accent-foreground',
            level > 0 && 'pl-10'
          )}
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            } else {
              handleItemClick(item.id);
            }
          }}
        >
          <Icon className="h-5 w-5 shrink-0" />
          {isOpen && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {hasChildren && (
                <span className="ml-auto">
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </span>
              )}
            </>
          )}
        </button>
        {hasChildren && isExpanded && isOpen && (
          <div className="mt-1">
            {item.children!.map((child) => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        'bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col',
        isOpen ? 'w-64' : 'w-16'
      )}
    >
      {/* ヘッダー */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {isOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">M</span>
              </div>
              <span className="font-semibold">Marketing Hub</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            className="shrink-0"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* メニュー */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => renderMenuItem(item))}
      </nav>

      {/* フッター */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="space-y-2">
          <button
            className={cn(
              'w-full flex items-center gap-3 px-4 py-2.5 text-base rounded-lg transition-colors',
              'hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <User className="h-5 w-5 shrink-0" />
            {isOpen && <span className="flex-1 text-left">プロフィール</span>}
          </button>
          <button
            className={cn(
              'w-full flex items-center gap-3 px-4 py-2.5 text-base rounded-lg transition-colors',
              'hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {isOpen && <span className="flex-1 text-left">ログアウト</span>}
          </button>
        </div>
      </div>
    </div>
  );
};