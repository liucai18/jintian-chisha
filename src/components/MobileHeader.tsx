import React from 'react';
import { ChefHat, Download, Moon, Sun, WifiOff } from 'lucide-react';
import { APP_META } from '../data/mockData';
import type { TabKey } from '../types/kitchen';

export interface MobileHeaderProps {
  readonly isDark: boolean;
  readonly isOnline: boolean;
  readonly canInstallPrompt: boolean;
  readonly onToggleTheme: () => void;
  readonly onSelectTab: (tab: TabKey) => void;
  readonly onInstallPwa: () => void;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  isDark,
  isOnline,
  canInstallPrompt,
  onToggleTheme,
  onSelectTab,
  onInstallPwa,
}) => {
  return (
    <header className="md:hidden sticky top-0 z-40 bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-surface-border/70 dark:border-surface-border-dark/80 transition-colors">
      <div className="h-14 px-4 flex items-center justify-between">
        <button
          className="flex items-center gap-2.5 text-left cursor-pointer"
          onClick={() => onSelectTab('today')}
          type="button"
        >
          <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm">
            <ChefHat className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-ink dark:text-ink-dark leading-none">
                {APP_META.name}
              </span>
              <span className="text-[10px] font-semibold text-primary px-1.5 py-0.5 rounded-full bg-primary-container dark:bg-primary-container-dark leading-none">
                每日菜单
              </span>
            </div>
            <p className="text-[11px] text-ink-muted dark:text-ink-muted-dark leading-none mt-1">
              {APP_META.mobileSubtitle}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {!isOnline && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary text-[10px] font-bold">
              <WifiOff className="w-3 h-3" />
              <span>离线</span>
            </span>
          )}
          {canInstallPrompt && (
            <button
              aria-label="安装应用到手机"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-primary text-white text-[11px] font-bold shadow-sm active:scale-95 transition-transform cursor-pointer"
              onClick={onInstallPwa}
              type="button"
            >
              <Download className="w-3.5 h-3.5" />
              <span>安装</span>
            </button>
          )}
          <button
            aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
            className="w-10 h-10 rounded-full bg-surface-low dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark flex items-center justify-center text-ink dark:text-ink-dark active:scale-95 transition-all cursor-pointer"
            onClick={onToggleTheme}
            type="button"
          >
            {isDark ? <Sun className="w-4 h-4 text-primary" /> : <Moon className="w-4 h-4 text-ink-muted" />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default MobileHeader;
