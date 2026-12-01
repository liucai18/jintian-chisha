import React from 'react';
import { Clock, Heart, History, Moon, Plus, Sun, Trash2, X } from 'lucide-react';
import RecipePhoto from '../components/RecipePhoto';
import PwaStatusCard from '../components/PwaStatusCard';
import ShoppingListPanel from '../components/ShoppingListPanel';
import type { IngredientCategory, Recipe, ShoppingItem } from '../types/kitchen';

export interface SavedAndShoppingPageProps {
  readonly shoppingList: readonly ShoppingItem[];
  readonly favoriteRecipes: readonly Recipe[];
  readonly recentRecipes: ReadonlyArray<{ readonly recipe: Recipe; readonly timestamp: number }>;
  readonly avoidRecent: boolean;
  readonly isDark: boolean;
  readonly canInstallPrompt: boolean;
  readonly isStandalone: boolean;
  readonly isIos: boolean;
  readonly isOnline: boolean;
  readonly swReady: boolean;
  readonly onInstallPwa: () => void;
  readonly onToggleTheme: () => void;
  readonly onToggleAvoidRecent: () => void;
  readonly onToggleShoppingItem: (id: string) => void;
  readonly onRemoveShoppingItem: (id: string) => void;
  readonly onAddCustomShoppingItem: (name: string, category: IngredientCategory) => void;
  readonly onClearCheckedShopping: () => void;
  readonly onClearAllShopping: () => void;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onToggleFavorite: (recipeId: string) => void;
  readonly onAddRecipeToShopping: (recipe: Recipe) => void;
  readonly onToggleRecent: (recipeId: string) => void;
  readonly onClearRecent: () => void;
}

function formatRelativeTime(ts: number): string {
  const diffHours = Math.max(0, Math.floor((Date.now() - ts) / 3600_000));
  if (diffHours < 1) return '刚刚吃过';
  if (diffHours < 24) return `${diffHours} 小时前`;
  const days = Math.floor(diffHours / 24);
  return `${days} 天前`;
}

export const SavedAndShoppingPage: React.FC<SavedAndShoppingPageProps> = ({
  shoppingList,
  favoriteRecipes,
  recentRecipes,
  avoidRecent,
  isDark,
  canInstallPrompt,
  isStandalone,
  isIos,
  isOnline,
  swReady,
  onInstallPwa,
  onToggleTheme,
  onToggleAvoidRecent,
  onToggleShoppingItem,
  onRemoveShoppingItem,
  onAddCustomShoppingItem,
  onClearCheckedShopping,
  onClearAllShopping,
  onOpenDetail,
  onToggleFavorite,
  onAddRecipeToShopping,
  onToggleRecent,
  onClearRecent,
}) => {
  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            Favorites & Groceries · 收藏与清单
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink dark:text-ink-dark mt-1">
            拿手好菜与买菜清单
          </h1>
          <p className="text-xs md:text-sm text-ink-muted dark:text-ink-muted-dark mt-1">
            所有收藏、买菜勾选项和最近吃过记录均保存在本地浏览器，随时打开即用。
          </p>
        </div>

        <button
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-xs font-bold text-ink dark:text-ink-dark hover:border-primary/40 transition-colors cursor-pointer"
          onClick={onToggleTheme}
          type="button"
        >
          {isDark ? <Sun className="w-4 h-4 text-primary" /> : <Moon className="w-4 h-4 text-primary" />}
          <span>{isDark ? '切回浅色厨房' : '切换深色护眼'}</span>
        </button>
      </section>

      {/* Main 2-column layout on desktop, 1-column on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Categorized Shopping List */}
        <div className="lg:col-span-7">
          <ShoppingListPanel
            items={shoppingList}
            onAddCustomItem={onAddCustomShoppingItem}
            onClearAll={onClearAllShopping}
            onClearChecked={onClearCheckedShopping}
            onRemoveItem={onRemoveShoppingItem}
            onToggleItem={onToggleShoppingItem}
          />
        </div>

        {/* Favorites & Recent History */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Favorites */}
          <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary fill-current" />
                <h2 className="text-base font-extrabold text-ink dark:text-ink-dark">
                  收藏的拿手菜
                </h2>
              </div>
              <span className="text-xs font-bold text-primary tabular-nums">
                {favoriteRecipes.length} 道
              </span>
            </div>

            {favoriteRecipes.length === 0 ? (
              <div className="py-6 text-center text-xs text-ink-muted dark:text-ink-muted-dark">
                还没有收藏的菜品，点击菜谱卡片右上角的爱心即可收藏。
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {favoriteRecipes.map((recipe) => (
                  <div
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-low/60 dark:bg-surface-low-dark border border-surface-border/70 dark:border-surface-border-dark"
                    key={recipe.id}
                  >
                    <div
                      className="w-16 h-16 rounded-xl overflow-hidden shrink-0 cursor-pointer"
                      onClick={() => onOpenDetail(recipe)}
                    >
                      <RecipePhoto
                        alt={recipe.title}
                        className="w-full h-full object-cover"
                        fallbackEmoji={recipe.fallbackEmoji}
                        src={recipe.imageUrl}
                      />
                    </div>
                    <div
                      className="flex-1 min-w-0 cursor-pointer"
                      onClick={() => onOpenDetail(recipe)}
                    >
                      <h3 className="text-sm font-bold text-ink dark:text-ink-dark truncate hover:text-primary transition-colors">
                        {recipe.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] text-ink-muted dark:text-ink-muted-dark mt-0.5 tabular-nums">
                        <span className="inline-flex items-center gap-0.5">
                          <Clock className="w-3 h-3 text-primary" />
                          {recipe.prepMinutes} 分钟
                        </span>
                        <span>·</span>
                        <span>{recipe.badge}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        aria-label={`把 ${recipe.title} 加入买菜清单`}
                        className="p-2 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                        onClick={() => onAddRecipeToShopping(recipe)}
                        title="加入买菜清单"
                        type="button"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        aria-label={`取消收藏 ${recipe.title}`}
                        className="p-2 rounded-full text-ink-subtle hover:text-primary transition-colors cursor-pointer"
                        onClick={() => onToggleFavorite(recipe.id)}
                        title="取消收藏"
                        type="button"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Recently Eaten History */}
          <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-basil" />
                <h2 className="text-base font-extrabold text-ink dark:text-ink-dark">
                  最近吃过记录
                </h2>
              </div>
              {recentRecipes.length > 0 && (
                <button
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted dark:text-ink-muted-dark hover:text-primary cursor-pointer"
                  onClick={onClearRecent}
                  type="button"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>清空</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-surface-low dark:bg-surface-low-dark border border-surface-border/70 dark:border-surface-border-dark">
              <div className="pr-2">
                <div className="text-xs font-bold text-ink dark:text-ink-dark">
                  自动避开连续重复推荐
                </div>
                <div className="text-[11px] text-ink-muted dark:text-ink-muted-dark">
                  开启后，今日推荐列表将跳过下方标记过的菜品
                </div>
              </div>
              <button
                aria-label="切换自动避开最近吃过"
                className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors shrink-0 cursor-pointer ${
                  avoidRecent
                    ? 'bg-basil justify-end'
                    : 'bg-surface-high dark:bg-surface-high-dark justify-start'
                }`}
                onClick={onToggleAvoidRecent}
                type="button"
              >
                <span className="w-5 h-5 rounded-full bg-surface-card shadow-sm" />
              </button>
            </div>

            {recentRecipes.length === 0 ? (
              <div className="py-5 text-center text-xs text-ink-muted dark:text-ink-muted-dark">
                暂无最近吃过记录，打开菜谱详情点击「标记吃过」即可避免近期重样。
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {recentRecipes.map(({ recipe, timestamp }) => (
                  <div
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-surface-low/60 dark:bg-surface-low-dark text-xs"
                    key={recipe.id}
                  >
                    <button
                      className="flex items-center gap-2 min-w-0 text-left cursor-pointer"
                      onClick={() => onOpenDetail(recipe)}
                      type="button"
                    >
                      <span className="text-base">{recipe.fallbackEmoji}</span>
                      <span className="font-bold text-ink dark:text-ink-dark truncate hover:text-primary">
                        {recipe.title}
                      </span>
                      <span className="text-[11px] text-ink-subtle dark:text-ink-subtle-dark shrink-0 tabular-nums">
                        {formatRelativeTime(timestamp)}
                      </span>
                    </button>
                    <button
                      aria-label={`移出最近吃过 ${recipe.title}`}
                      className="text-ink-subtle hover:text-primary px-2 py-1 rounded-full cursor-pointer shrink-0"
                      onClick={() => onToggleRecent(recipe.id)}
                      type="button"
                    >
                      移出
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <PwaStatusCard
            canInstallPrompt={canInstallPrompt}
            isIos={isIos}
            isOnline={isOnline}
            isStandalone={isStandalone}
            onInstall={onInstallPwa}
            swReady={swReady}
          />
        </div>
      </div>
    </div>
  );
};

export default SavedAndShoppingPage;
