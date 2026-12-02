import React from 'react';
import { CheckCircle2, Clock, Plus, ShoppingCart, Sparkles } from 'lucide-react';
import type { FridgeMatchResult } from '../hooks/useFridgeMatcher';
import type { Recipe, RecipeIngredient } from '../types/kitchen';
import RecipePhoto from './RecipePhoto';

export interface FridgeMatchCardProps {
  readonly match: FridgeMatchResult;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onAddMissingToShopping: (
    ingredients: readonly RecipeIngredient[],
    recipeTitle: string
  ) => void;
}

export const FridgeMatchCard: React.FC<FridgeMatchCardProps> = ({
  match,
  onOpenDetail,
  onAddMissingToShopping,
}) => {
  const { recipe, matchedIngredients, missingRequired, matchPercent, canCookNow } = match;

  return (
    <article
      className={`rounded-card bg-surface-card dark:bg-surface-card-dark border transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-kitchen dark:shadow-kitchen-dark ${
        canCookNow
          ? 'border-basil/40 dark:border-basil/40 ring-1 ring-basil/15'
          : 'border-surface-border dark:border-surface-border-dark'
      }`}
    >
      <div>
        <div
          className="relative h-44 w-full overflow-hidden cursor-pointer bg-surface-low dark:bg-surface-low-dark"
          onClick={() => onOpenDetail(recipe)}
        >
          <RecipePhoto
            alt={recipe.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            fallbackEmoji={recipe.fallbackEmoji}
            src={recipe.imageUrl}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

          <div
            className={`absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold tabular-nums shadow-sm ${
              canCookNow
                ? 'bg-basil text-white'
                : 'bg-surface-card/95 dark:bg-surface-card-dark/95 text-ink dark:text-ink-dark'
            }`}
          >
            {canCookNow ? (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>现在就能做 · 100%</span>
              </>
            ) : (
              <span>匹配度 {matchPercent}%</span>
            )}
          </div>

          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
            <h3 className="text-lg font-extrabold tracking-tight truncate pr-2">
              {recipe.title}
            </h3>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-semibold tabular-nums shrink-0">
              <Clock className="w-3 h-3" />
              {recipe.prepMinutes} 分
            </span>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-3">
          {matchedIngredients.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold text-basil flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                已有食材（{matchedIngredients.length}）
              </span>
              <div className="flex flex-wrap gap-1.5">
                {matchedIngredients.map((ing) => (
                  <span
                    className="px-2.5 py-0.5 rounded-full bg-basil-container dark:bg-basil-container-dark text-basil-on-container dark:text-basil-on-container-dark text-[11px] font-semibold"
                    key={ing.name}
                  >
                    {ing.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {missingRequired.length > 0 ? (
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold text-primary">
                还差 {missingRequired.length} 样必备食材
              </span>
              <div className="flex flex-wrap gap-1.5">
                {missingRequired.map((ing) => (
                  <span
                    className="px-2.5 py-0.5 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark text-[11px] font-semibold"
                    key={ing.name}
                  >
                    缺 {ing.name}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-xs font-semibold text-basil">
              冰箱食材齐全，马上就能下锅！
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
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

        {missingRequired.length > 0 ? (
          <button
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
            onClick={() => onAddMissingToShopping(missingRequired, recipe.title)}
            type="button"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" />
            <span>缺料加清单</span>
          </button>
        ) : (
          <a
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-basil hover:bg-basil-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
            href={`/recipes/${recipe.id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenDetail(recipe);
            }}
          >
            <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
            <span>立即开做</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default FridgeMatchCard;
