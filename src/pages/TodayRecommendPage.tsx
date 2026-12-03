import React from 'react';
import { BookmarkCheck, RotateCcw } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import HeroRandomizer from '../components/HeroRandomizer';
import RecipeCard from '../components/RecipeCard';
import { APP_META } from '../data/mockData';
import { COLLECTION_PAGES } from '../data/seoData';
import type { FilterTag, Recipe } from '../types/kitchen';

export interface TodayRecommendPageProps {
  readonly activeFilter: FilterTag;
  readonly searchQuery: string;
  readonly avoidRecent: boolean;
  readonly recentCount: number;
  readonly recentIdSet: ReadonlySet<string>;
  readonly favoriteIdSet: ReadonlySet<string>;
  readonly spotlightRecipe: Recipe;
  readonly isFlipping: boolean;
  readonly filteredRecipes: readonly Recipe[];
  readonly onSelectFilter: (tag: FilterTag) => void;
  readonly onChangeSearch: (query: string) => void;
  readonly onToggleAvoidRecent: () => void;
  readonly onDrawRandom: () => void;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onNavigate: (path: string) => void;
  readonly onToggleFavorite: (recipeId: string) => void;
  readonly onAddToShopping: (recipe: Recipe) => void;
}

export const TodayRecommendPage: React.FC<TodayRecommendPageProps> = ({
  activeFilter,
  searchQuery,
  avoidRecent,
  recentCount,
  recentIdSet,
  favoriteIdSet,
  spotlightRecipe,
  isFlipping,
  filteredRecipes,
  onSelectFilter,
  onChangeSearch,
  onToggleAvoidRecent,
  onDrawRandom,
  onOpenDetail,
  onNavigate,
  onToggleFavorite,
  onAddToShopping,
}) => {
  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <FilterBar
        activeFilter={activeFilter}
        onChangeSearch={onChangeSearch}
        onSelectFilter={onSelectFilter}
        searchQuery={searchQuery}
      />

      <HeroRandomizer
        avoidRecent={avoidRecent}
        isFavorite={favoriteIdSet.has(spotlightRecipe.id)}
        isFlipping={isFlipping}
        onAddToShopping={onAddToShopping}
        onDrawRandom={onDrawRandom}
        onOpenDetail={onOpenDetail}
        onToggleFavorite={onToggleFavorite}
        recentCount={recentCount}
        recipe={spotlightRecipe}
      />

      <section className="flex flex-col gap-4 md:gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="hidden md:inline text-xs font-mono font-bold text-primary">
              02 /
            </span>
            <h2 className="text-lg md:text-xl font-extrabold tracking-tight text-ink dark:text-ink-dark">
              今日精选家常菜
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark text-xs font-bold tabular-nums">
              共 {filteredRecipes.length} 道
            </span>
          </div>

          <button
            className={`md:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
              avoidRecent
                ? 'bg-basil-container dark:bg-basil-container-dark border-basil/30 text-basil-on-container dark:text-basil-on-container-dark'
                : 'bg-surface-low dark:bg-surface-card-dark border-surface-border dark:border-surface-border-dark text-ink-muted dark:text-ink-muted-dark'
            }`}
            onClick={onToggleAvoidRecent}
            type="button"
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span className="tabular-nums">
              {avoidRecent ? `避开最近 ${recentCount} 道` : '显示全部'}
            </span>
          </button>
        </div>

        {filteredRecipes.length === 0 ? (
          <div className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark p-10 text-center flex flex-col items-center gap-3">
            <span className="text-4xl">🍳</span>
            <h3 className="text-base font-bold text-ink dark:text-ink-dark">
              没有找到完全符合条件的菜谱
            </h3>
            <p className="text-xs text-ink-muted dark:text-ink-muted-dark max-w-sm">
              可以清空搜索词、切换筛选标签，或暂时关闭「避开最近吃过」查看全部推荐。
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <button
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-white text-xs font-bold cursor-pointer"
                onClick={() => {
                  onSelectFilter('全部');
                  onChangeSearch('');
                }}
                type="button"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>重置筛选</span>
              </button>
              {avoidRecent && recentCount > 0 && (
                <button
                  className="px-4 py-2 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink dark:text-ink-dark text-xs font-semibold cursor-pointer"
                  onClick={onToggleAvoidRecent}
                  type="button"
                >
                  显示最近吃过的菜
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                isFavorite={favoriteIdSet.has(recipe.id)}
                isRecent={recentIdSet.has(recipe.id)}
                key={recipe.id}
                onAddToShopping={onAddToShopping}
                onOpenDetail={onOpenDetail}
                onToggleFavorite={onToggleFavorite}
                recipe={recipe}
              />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-ink dark:text-ink-dark">
            专题菜谱合集直达
          </h2>
          <span className="text-[11px] text-ink-muted dark:text-ink-muted-dark">
            按场景与耗时快速浏览
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {COLLECTION_PAGES.map((col) => (
            <a
              className="px-3.5 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink-muted dark:text-ink-muted-dark hover:text-primary hover:bg-primary-container/60 dark:hover:bg-primary-container-dark/60 transition-colors"
              href={`/collections/${col.slug}`}
              key={col.slug}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/collections/${col.slug}`);
              }}
            >
              {col.label}
            </a>
          ))}
        </div>
      </section>

      <footer className="py-4 flex flex-col items-center justify-center gap-1.5 text-ink-subtle dark:text-ink-subtle-dark text-xs">
        <div className="w-10 h-1 rounded-full bg-surface-high dark:bg-surface-high-dark" />
        <span>{APP_META.recentFooterNote}</span>
      </footer>
    </div>
  );
};

export default TodayRecommendPage;
