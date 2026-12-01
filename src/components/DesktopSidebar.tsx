import React from 'react';
import {
  BookmarkCheck,
  ChefHat,
  History,
  Moon,
  Refrigerator,
  ShoppingBasket,
  Sun,
  UtensilsCrossed,
} from 'lucide-react';
import { APP_META } from '../data/mockData';
import type { TabKey } from '../types/kitchen';
import PwaStatusCard from './PwaStatusCard';

export interface DesktopSidebarProps {
  readonly activeTab: TabKey;
  readonly onSelectTab: (tab: TabKey) => void;
  readonly shoppingCount: number;
  readonly favoriteCount: number;
  readonly recentCount: number;
  readonly avoidRecent: boolean;
  readonly onToggleAvoidRecent: () => void;
  readonly isDark: boolean;
  readonly onToggleTheme: () => void;
  readonly canInstallPrompt: boolean;
  readonly isStandalone: boolean;
  readonly isIos: boolean;
  readonly isOnline: boolean;
  readonly swReady: boolean;
  readonly onInstallPwa: () => void;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeTab,
  onSelectTab,
  shoppingCount,
  favoriteCount,
  recentCount,
  avoidRecent,
  onToggleAvoidRecent,
  isDark,
  onToggleTheme,
  canInstallPrompt,
  isStandalone,
  isIos,
  isOnline,
  swReady,
  onInstallPwa,
}) => {
  const navItems: ReadonlyArray<{
    readonly key: TabKey;
    readonly label: string;
    readonly sublabel: string;
    readonly icon: React.ReactNode;
    readonly badge?: number;
  }> = [
    {
      key: 'today',
      label: '今日推荐',
      sublabel: '每日灵感与随机翻牌',
      icon: <UtensilsCrossed className="w-5 h-5" />,
    },
    {
      key: 'fridge',
      label: '冰箱清库存',
      sublabel: '按现有食材智能配菜',
      icon: <Refrigerator className="w-5 h-5" />,
    },
    {
      key: 'saved',
      label: '收藏与买菜清单',
      sublabel: `已收藏 ${favoriteCount} 道菜`,
      icon: <ShoppingBasket className="w-5 h-5" />,
      badge: shoppingCount > 0 ? shoppingCount : undefined,
    },
  ];

  return (
    <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-72 z-40 flex-col justify-between py-7 px-5 bg-surface-low dark:bg-surface-low-dark border-r border-surface-border dark:border-surface-border-dark transition-colors">
      <div>
        <button
          className="w-full px-2 mb-8 flex items-center gap-3.5 text-left group cursor-pointer"
          onClick={() => onSelectTab('today')}
          type="button"
        >
          <div className="w-11 h-11 rounded-2xl bg-primary text-white flex items-center justify-center shadow-tomato-glow group-hover:scale-105 transition-transform">
            <ChefHat className="w-6 h-6" />
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-ink dark:text-ink-dark leading-tight">
              {APP_META.name}
            </div>
            <div className="text-xs text-ink-muted dark:text-ink-muted-dark mt-0.5">
              {APP_META.subtitle}
            </div>
          </div>
        </button>

        <nav aria-label="主导航" className="flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark font-bold shadow-sm'
                    : 'text-ink-muted dark:text-ink-muted-dark hover:bg-surface-high/70 dark:hover:bg-surface-high-dark hover:text-ink dark:hover:text-ink-dark'
                }`}
                key={item.key}
                onClick={() => onSelectTab(item.key)}
                type="button"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={isActive ? 'text-primary' : ''}>{item.icon}</span>
                  <div className="min-w-0">
                    <div className="text-sm leading-snug truncate">{item.label}</div>
                    <div className="text-[11px] opacity-75 truncate font-normal mt-0.5">
                      {item.sublabel}
                    </div>
                  </div>
                </div>
                {item.badge !== undefined && (
                  <span className="ml-2 px-2.5 py-0.5 rounded-full text-xs font-bold tabular-nums bg-primary text-white shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-xs text-ink dark:text-ink-dark hover:border-primary/40 transition-colors cursor-pointer"
          onClick={onToggleTheme}
          type="button"
        >
          <span className="flex items-center gap-2 font-medium">
            {isDark ? (
              <Moon className="w-4 h-4 text-primary" />
            ) : (
              <Sun className="w-4 h-4 text-primary" />
            )}
            <span>{isDark ? '深色护眼模式' : '浅色暖厨模式'}</span>
          </span>
          <span
            className={`w-10 h-5 rounded-full p-0.5 flex items-center transition-colors ${
              isDark ? 'bg-primary justify-end' : 'bg-surface-high dark:bg-surface-high-dark justify-start'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-surface-card dark:bg-surface-card-dark shadow-sm" />
          </span>
        </button>

        <button
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs transition-colors cursor-pointer border ${
            avoidRecent
              ? 'bg-basil-container/80 dark:bg-basil-container-dark/80 border-basil/20 text-basil-on-container dark:text-basil-on-container-dark'
              : 'bg-surface-card dark:bg-surface-card-dark border-surface-border dark:border-surface-border-dark text-ink-muted dark:text-ink-muted-dark'
          }`}
          onClick={onToggleAvoidRecent}
          title="点击切换是否自动避开最近吃过的菜品"
          type="button"
        >
          <span className="flex items-center gap-2 truncate">
            {avoidRecent ? (
              <BookmarkCheck className="w-4 h-4 text-basil shrink-0" />
            ) : (
              <History className="w-4 h-4 shrink-0" />
            )}
            <span className="truncate tabular-nums">
              {avoidRecent ? `已避开最近吃过 ${recentCount} 道` : '未避开最近吃过'}
            </span>
          </span>
          <span className="text-[11px] font-semibold shrink-0 ml-1">
            {avoidRecent ? '开启' : '关闭'}
          </span>
        </button>

        <PwaStatusCard
          canInstallPrompt={canInstallPrompt}
          compact
          isIos={isIos}
          isOnline={isOnline}
          isStandalone={isStandalone}
          onInstall={onInstallPwa}
          swReady={swReady}
        />
      </div>
    </aside>
  );
};

export default DesktopSidebar;
