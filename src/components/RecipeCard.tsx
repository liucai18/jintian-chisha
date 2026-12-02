import React from 'react';
import { Clock, Heart, ListOrdered, Plus } from 'lucide-react';
import type { Recipe } from '../types/kitchen';
import RecipePhoto from './RecipePhoto';

export interface RecipeCardProps {
  readonly recipe: Recipe;
  readonly isFavorite: boolean;
  readonly isRecent?: boolean;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onToggleFavorite: (recipeId: string) => void;
  readonly onAddToShopping: (recipe: Recipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  isFavorite,
  isRecent = false,
  onOpenDetail,
  onToggleFavorite,
  onAddToShopping,
}) => {
  const isLightFit = recipe.categories.includes('清淡减脂');

  return (
    <article className="group rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen hover:shadow-kitchen-hover dark:shadow-kitchen-dark hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      <div>
        <div className="relative h-48 md:h-52 w-full overflow-hidden bg-surface-low dark:bg-surface-low-dark">
          <a
            aria-label={`查看${recipe.title}做法`}
            className="block w-full h-full"
            href={`/recipes/${recipe.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenDetail(recipe);
            }}
          >
            <RecipePhoto
              alt={`${recipe.title}家常菜成品图`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              fallbackEmoji={recipe.fallbackEmoji}
              src={recipe.imageUrl}
            />
          </a>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

          <span
            className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md shadow-sm ${
              isLightFit
                ? 'bg-basil/90 text-white'
                : 'bg-surface-card/90 dark:bg-surface-card-dark/90 text-ink dark:text-ink-dark'
            }`}
          >
            {recipe.badge}
          </span>

          {isRecent && (
            <span className="absolute bottom-3 left-3.5 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-medium">
              最近吃过
            </span>
          )}

          <button
            aria-label={isFavorite ? `取消收藏 ${recipe.title}` : `收藏 ${recipe.title}`}
            className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center shadow-sm active:scale-90 transition-all cursor-pointer ${
              isFavorite
                ? 'bg-primary text-white'
                : 'bg-surface-card/90 dark:bg-surface-card-dark/90 text-ink-muted dark:text-ink-muted-dark hover:text-primary'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(recipe.id);
            }}
            type="button"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="p-4 md:p-5 flex flex-col gap-3">
          <a
            className="block group/link"
            href={`/recipes/${recipe.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenDetail(recipe);
            }}
          >
            <h3 className="text-lg font-extrabold tracking-tight text-ink dark:text-ink-dark group-hover/link:text-primary group-hover:text-primary transition-colors truncate">
              {recipe.title}
            </h3>
            <p className="text-xs text-ink-muted dark:text-ink-muted-dark line-clamp-1 mt-1">
              {recipe.tagline}
            </p>
          </a>

          <div className="flex items-center gap-2 tabular-nums">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink dark:text-ink-dark text-xs font-semibold">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {recipe.prepMinutes} 分钟
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink dark:text-ink-dark text-xs font-semibold">
              <ListOrdered className="w-3.5 h-3.5 text-primary" />
              {recipe.steps.length} 步
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {recipe.ingredients.slice(0, 3).map((ing) => (
              <span
                className="px-2.5 py-0.5 rounded-full bg-surface-low/80 dark:bg-surface-low-dark text-ink-muted dark:text-ink-muted-dark text-[11px] font-medium"
                key={ing.name}
              >
                {ing.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 md:px-5 pb-4 md:pb-5 pt-1 flex items-center justify-between gap-2">
        <a
          className="whitespace-nowrap shrink-0 px-3.5 py-2 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink dark:text-ink-dark hover:text-primary transition-colors cursor-pointer"
          href={`/recipes/${recipe.id}`}
          onClick={(e) => {
            e.preventDefault();
            onOpenDetail(recipe);
          }}
        >
          查看做法
        </a>
        <button
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark hover:bg-primary hover:text-white text-xs font-bold transition-colors cursor-pointer active:scale-95"
          onClick={() => onAddToShopping(recipe)}
          type="button"
        >
          <Plus className="w-3.5 h-3.5 shrink-0" />
          <span>买菜清单</span>
        </button>
      </div>
    </article>
  );
};

export default RecipeCard;
