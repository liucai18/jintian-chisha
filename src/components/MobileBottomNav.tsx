import React from 'react';
import { Refrigerator, ShoppingBasket, UtensilsCrossed } from 'lucide-react';
import type { TabKey } from '../types/kitchen';

export interface MobileBottomNavProps {
  readonly activeTab: TabKey;
  readonly onSelectTab: (tab: TabKey) => void;
  readonly shoppingCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  shoppingCount,
}) => {
  const tabs: ReadonlyArray<{
    readonly key: TabKey;
    readonly label: string;
    readonly icon: React.ReactNode;
    readonly badge?: number;
  }> = [
    {
      key: 'today',
      label: '今日推荐',
      icon: <UtensilsCrossed className="w-5 h-5" />,
    },
    {
      key: 'fridge',
      label: '冰箱清库存',
      icon: <Refrigerator className="w-5 h-5" />,
    },
    {
      key: 'saved',
      label: '收藏与清单',
      icon: <ShoppingBasket className="w-5 h-5" />,
      badge: shoppingCount > 0 ? shoppingCount : undefined,
    },
  ];

  return (
    <nav
      aria-label="移动端底部导航"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-surface-card/95 dark:bg-surface-card-dark/95 backdrop-blur-xl border-t border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark transition-colors"
    >
      <div className="grid grid-cols-3 h-16 px-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                isActive
                  ? 'text-primary font-bold'
                  : 'text-ink-muted dark:text-ink-muted-dark font-medium'
              }`}
              key={tab.key}
              onClick={() => onSelectTab(tab.key)}
              type="button"
            >
              <div className="relative flex items-center justify-center">
                {tab.icon}
                {tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-white text-[10px] font-bold tabular-nums flex items-center justify-center ring-2 ring-surface-card dark:ring-surface-card-dark">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
