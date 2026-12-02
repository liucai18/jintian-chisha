import React from 'react';
import {
  BookOpen,
  Clock,
  Flame,
  Heart,
  ListOrdered,
  ShoppingCart,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { Recipe } from '../types/kitchen';
import RecipePhoto from './RecipePhoto';

export interface HeroRandomizerProps {
  readonly recipe: Recipe;
  readonly isFlipping: boolean;
  readonly isFavorite: boolean;
  readonly recentCount: number;
  readonly avoidRecent: boolean;
  readonly onDrawRandom: () => void;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onAddToShopping: (recipe: Recipe) => void;
  readonly onToggleFavorite: (recipeId: string) => void;
}

export const HeroRandomizer: React.FC<HeroRandomizerProps> = ({
  recipe,
  isFlipping,
  isFavorite,
  recentCount,
  avoidRecent,
  onDrawRandom,
  onOpenDetail,
  onAddToShopping,
  onToggleFavorite,
}) => {
  return (
    <section className="relative">
      <div
        className={`relative rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark overflow-hidden transition-all ${
          isFlipping ? 'animate-card-flip' : ''
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary-container/30 dark:from-primary/10 dark:via-transparent dark:to-primary-container-dark/25 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left editorial info + CTA */}
          <div className="lg:col-span-6 p-5 md:p-8 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    今日翻牌
                  </span>
                  <span className="text-xs text-ink-muted dark:text-ink-muted-dark">
                    不知道吃什么？摇一摇灵感
                  </span>
                </div>

                {/* Mobile quick shuffle trigger */}
                <button
                  className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
                  onClick={onDrawRandom}
                  type="button"
                >
                  <Shuffle className={`w-3.5 h-3.5 ${isFlipping ? 'animate-spin' : ''}`} />
                  <span>帮我选一道</span>
                </button>
              </div>

              <a
                className="block group"
                href={`/recipes/${recipe.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDetail(recipe);
                }}
              >
                <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-ink dark:text-ink-dark group-hover:text-primary transition-colors">
                  {recipe.title}
                </h2>
                <p className="text-sm text-ink-muted dark:text-ink-muted-dark mt-1.5">
                  {recipe.tagline}
                </p>
              </a>

              <div className="flex flex-wrap items-center gap-2 pt-1 tabular-nums">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink dark:text-ink-dark text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <span>{recipe.prepMinutes} 分钟</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink dark:text-ink-dark text-xs font-semibold">
                  <ListOrdered className="w-3.5 h-3.5 text-primary" />
                  <span>{recipe.steps.length} 步</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-basil-container dark:bg-basil-container-dark text-basil-on-container dark:text-basil-on-container-dark text-xs font-semibold">
                  <Flame className="w-3.5 h-3.5 text-basil" />
                  <span>{recipe.calories} kcal</span>
                </span>
              </div>
            </div>

            <div className="hidden lg:flex flex-wrap items-center gap-4 pt-2">
              <button
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-tomato-glow hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                onClick={onDrawRandom}
                type="button"
              >
                <Shuffle className={`w-4 h-4 ${isFlipping ? 'animate-spin' : ''}`} />
                <span>帮我选一道</span>
              </button>
              <span className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
                {avoidRecent
                  ? `已避开最近吃过的 ${recentCount} 道菜`
                  : '当前包含全部备选菜谱'}
              </span>
            </div>
          </div>

          {/* Right visual dish stage + action buttons */}
          <div className="lg:col-span-6 relative min-h-[220px] md:min-h-[300px] lg:min-h-[330px] overflow-hidden group">
            <a
              aria-label={`查看${recipe.title}详情`}
              className="block w-full h-full"
              href={`/recipes/${recipe.id}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenDetail(recipe);
              }}
            >
              <RecipePhoto
                alt={`${recipe.title}成品图`}
                className="w-full h-56 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                fallbackEmoji={recipe.fallbackEmoji}
                src={recipe.imageUrl}
              />
            </a>
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

            <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-semibold">
              {recipe.badge}
            </div>

            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <a
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-card/95 dark:bg-surface-card-dark/95 backdrop-blur-md text-ink dark:text-ink-dark text-xs font-bold shadow-sm hover:bg-surface-card dark:hover:bg-surface-high-dark active:scale-95 transition-all cursor-pointer"
                  href={`/recipes/${recipe.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenDetail(recipe);
                  }}
                >
                  <BookOpen className="w-3.5 h-3.5 text-primary" />
                  <span>查看做法</span>
                </a>
                <button
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
                  onClick={() => onAddToShopping(recipe)}
                  type="button"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>加入买菜清单</span>
                </button>
              </div>

              <button
                aria-label={isFavorite ? '取消收藏' : '收藏这道菜'}
                className={`w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm active:scale-90 transition-all cursor-pointer ${
                  isFavorite
                    ? 'bg-primary text-white'
                    : 'bg-surface-card/90 dark:bg-surface-card-dark/90 text-ink-muted dark:text-ink-muted-dark hover:text-primary'
                }`}
                onClick={() => onToggleFavorite(recipe.id)}
                type="button"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroRandomizer;
