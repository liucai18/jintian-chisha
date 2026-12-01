import React, { useEffect, useState } from 'react';
import {
  Check,
  ChefHat,
  Clock,
  Flame,
  Heart,
  History,
  ShoppingCart,
  Sparkles,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import type { Recipe } from '../types/kitchen';
import CookingTimer from './CookingTimer';
import RecipePhoto from './RecipePhoto';

export interface RecipeDetailModalProps {
  readonly recipe: Recipe | null;
  readonly isFavorite: boolean;
  readonly isRecent: boolean;
  readonly fridgeIngredients: readonly string[];
  readonly onClose: () => void;
  readonly onToggleFavorite: (recipeId: string) => void;
  readonly onToggleRecent: (recipeId: string) => void;
  readonly onAddToShopping: (recipe: Recipe) => void;
}

export const RecipeDetailModal: React.FC<RecipeDetailModalProps> = ({
  recipe,
  isFavorite,
  isRecent,
  fridgeIngredients,
  onClose,
  onToggleFavorite,
  onToggleRecent,
  onAddToShopping,
}) => {
  const [completedSteps, setCompletedSteps] = useState<readonly number[]>([]);
  const [isPhotoZoomed, setIsPhotoZoomed] = useState(false);

  useEffect(() => {
    setCompletedSteps([]);
    setIsPhotoZoomed(false);
  }, [recipe?.id]);

  useEffect(() => {
    if (!recipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isPhotoZoomed) {
          setIsPhotoZoomed(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recipe, isPhotoZoomed, onClose]);

  if (!recipe) return null;

  const ownedSet = new Set(fridgeIngredients.map((item) => item.trim().toLowerCase()));

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const timerPresets = recipe.steps
    .map((s) => s.timerMinutes)
    .filter((m): m is number => typeof m === 'number' && m > 0);
  const presets = timerPresets.length > 0 ? timerPresets : [3, 5, recipe.prepMinutes];

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 backdrop-blur-sm md:p-6"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="w-full md:max-w-2xl max-h-[92dvh] bg-surface-card dark:bg-surface-card-dark rounded-t-[24px] md:rounded-card border border-surface-border dark:border-surface-border-dark shadow-2xl overflow-hidden flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top cover photo */}
        <div
          className="relative h-52 md:h-64 shrink-0 overflow-hidden bg-surface-low dark:bg-surface-low-dark group cursor-zoom-in"
          onClick={() => setIsPhotoZoomed(true)}
        >
          <RecipePhoto
            alt={recipe.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            fallbackEmoji={recipe.fallbackEmoji}
            src={recipe.imageUrl}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

          <button
            aria-label="放大查看高清菜品图"
            className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-white hover:bg-black/65 text-[11px] font-semibold transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsPhotoZoomed(true);
            }}
            type="button"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>高清大图</span>
          </button>

          <button
            aria-label="关闭菜谱详情"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 backdrop-blur-md text-white hover:bg-black/65 flex items-center justify-center transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            type="button"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
            <div className="min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary text-white text-[11px] font-bold mb-1.5">
                {recipe.badge}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight truncate">
                {recipe.title}
              </h2>
              <p className="text-xs md:text-sm text-white/85 mt-0.5 truncate">{recipe.tagline}</p>
            </div>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 flex flex-col gap-6">
          {/* Quick meta pills */}
          <div className="flex flex-wrap items-center gap-2 tabular-nums">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink dark:text-ink-dark">
              <Clock className="w-3.5 h-3.5 text-primary" />
              耗时 {recipe.prepMinutes} 分钟
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink dark:text-ink-dark">
              <Users className="w-3.5 h-3.5 text-primary" />
              {recipe.servings}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink dark:text-ink-dark">
              <ChefHat className="w-3.5 h-3.5 text-primary" />
              难度：{recipe.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-basil-container dark:bg-basil-container-dark text-basil-on-container dark:text-basil-on-container-dark text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 text-basil" />
              约 {recipe.calories} kcal
            </span>
          </div>

          {/* Interactive Cooking Timer */}
          <CookingTimer defaultMinutes={presets[0]} presetMinutes={presets} />

          {/* Ingredients section */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-ink dark:text-ink-dark">
                所需食材清单
              </h3>
              <span className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
                共 {recipe.ingredients.length} 项
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredients.map((ing) => {
                const isOwned = ownedSet.has(ing.name.toLowerCase());
                return (
                  <div
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs ${
                      isOwned
                        ? 'bg-basil-container/60 dark:bg-basil-container-dark/60 border-basil/25 text-ink dark:text-ink-dark'
                        : 'bg-surface-low/60 dark:bg-surface-low-dark border-surface-border dark:border-surface-border-dark text-ink dark:text-ink-dark'
                    }`}
                    key={ing.name}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold truncate">{ing.name}</span>
                      {isOwned && (
                        <span className="px-1.5 py-0.5 rounded-full bg-basil text-white text-[10px] font-semibold shrink-0">
                          冰箱已有
                        </span>
                      )}
                      {ing.optional && !isOwned && (
                        <span className="text-[10px] text-ink-subtle dark:text-ink-subtle-dark shrink-0">
                          可选
                        </span>
                      )}
                    </div>
                    <span className="text-ink-muted dark:text-ink-muted-dark font-medium shrink-0 ml-2">
                      {ing.amount}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Step-by-step instructions */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-ink dark:text-ink-dark">
                分步做法（点击步骤打卡）
              </h3>
              <span className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
                已完成 {completedSteps.length} / {recipe.steps.length}
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {recipe.steps.map((step, index) => {
                const done = completedSteps.includes(index);
                return (
                  <button
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                      done
                        ? 'bg-basil-container/40 dark:bg-basil-container-dark/40 border-basil/30 opacity-80'
                        : 'bg-surface-low/50 dark:bg-surface-low-dark border-surface-border dark:border-surface-border-dark hover:border-primary/40'
                    }`}
                    key={step.title}
                    onClick={() => toggleStep(index)}
                    type="button"
                  >
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        done
                          ? 'bg-basil text-white'
                          : 'bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark'
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            done
                              ? 'line-through text-ink-muted dark:text-ink-muted-dark'
                              : 'text-ink dark:text-ink-dark'
                          }`}
                        >
                          {step.title}
                        </span>
                        {step.timerMinutes && (
                          <span className="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-surface-card dark:bg-surface-card-dark text-primary shrink-0">
                            约 {step.timerMinutes} 分钟
                          </span>
                        )}
                      </div>
                      <p className="text-xs leading-relaxed text-ink-muted dark:text-ink-muted-dark mt-1">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Chef tip */}
          <div className="rounded-2xl bg-primary-container/50 dark:bg-primary-container-dark/40 border border-primary/20 p-4 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div className="text-xs leading-relaxed text-ink dark:text-ink-dark">
              <span className="font-bold text-primary">主厨小贴士：</span>
              {recipe.chefTip}
            </div>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="p-4 md:px-6 border-t border-surface-border dark:border-surface-border-dark bg-surface-card dark:bg-surface-card-dark flex flex-wrap items-center justify-between gap-2.5 pb-safe">
          <div className="flex items-center gap-2">
            <button
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-primary-container dark:bg-primary-container-dark border-primary/30 text-primary'
                  : 'bg-surface-low dark:bg-surface-high-dark border-transparent text-ink-muted dark:text-ink-muted-dark hover:text-primary'
              }`}
              onClick={() => onToggleFavorite(recipe.id)}
              type="button"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? '已收藏' : '收藏菜谱'}</span>
            </button>

            <button
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                isRecent
                  ? 'bg-basil-container dark:bg-basil-container-dark border-basil/30 text-basil-on-container dark:text-basil-on-container-dark'
                  : 'bg-surface-low dark:bg-surface-high-dark border-transparent text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark'
              }`}
              onClick={() => onToggleRecent(recipe.id)}
              type="button"
            >
              <History className="w-4 h-4" />
              <span>{isRecent ? '已记为最近吃过' : '标记吃过'}</span>
            </button>
          </div>

          <button
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-tomato-glow active:scale-95 transition-all cursor-pointer"
            onClick={() => onAddToShopping(recipe)}
            type="button"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>加入买菜清单</span>
          </button>
        </div>
      </div>

      {isPhotoZoomed && (
        <div
          aria-label="高清菜品大图预览"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-up"
          onClick={(e) => {
            e.stopPropagation();
            setIsPhotoZoomed(false);
          }}
          role="dialog"
        >
          <button
            aria-label="退出高清大图"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsPhotoZoomed(false);
            }}
            type="button"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-5xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <RecipePhoto
              alt={recipe.title}
              className="w-full max-h-[80vh] object-contain rounded-card shadow-2xl"
              fallbackEmoji={recipe.fallbackEmoji}
              src={recipe.imageUrl}
            />
            <div className="text-center text-white">
              <div className="text-lg font-extrabold">{recipe.title}</div>
              <div className="text-xs text-white/75 mt-0.5">{recipe.tagline}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeDetailModal;
