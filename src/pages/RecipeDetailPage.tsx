import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChefHat,
  Clock,
  Flame,
  Heart,
  HelpCircle,
  History,
  ShoppingCart,
  Sparkles,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import CookingTimer from '../components/CookingTimer';
import RecipeCard from '../components/RecipeCard';
import RecipePhoto from '../components/RecipePhoto';
import { RECIPES } from '../data/mockData';
import { getRecipeFaqs, TAG_TO_SLUG_MAP } from '../data/seoData';
import type { FilterTag, Recipe } from '../types/kitchen';

export interface RecipeDetailPageProps {
  readonly recipe: Recipe;
  readonly isFavorite: boolean;
  readonly isRecent: boolean;
  readonly fridgeIngredients: readonly string[];
  readonly favoriteIdSet: ReadonlySet<string>;
  readonly recentIdSet: ReadonlySet<string>;
  readonly onBack: () => void;
  readonly onNavigate: (path: string) => void;
  readonly onToggleFavorite: (recipeId: string) => void;
  readonly onToggleRecent: (recipeId: string) => void;
  readonly onAddToShopping: (recipe: Recipe) => void;
}

export const RecipeDetailPage: React.FC<RecipeDetailPageProps> = ({
  recipe,
  isFavorite,
  isRecent,
  fridgeIngredients,
  favoriteIdSet,
  recentIdSet,
  onBack,
  onNavigate,
  onToggleFavorite,
  onToggleRecent,
  onAddToShopping,
}) => {
  const [completedSteps, setCompletedSteps] = useState<readonly number[]>([]);
  const [isPhotoZoomed, setIsPhotoZoomed] = useState(false);

  useEffect(() => {
    setCompletedSteps([]);
    setIsPhotoZoomed(false);
  }, [recipe.id]);

  useEffect(() => {
    if (!isPhotoZoomed) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPhotoZoomed(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPhotoZoomed]);

  const ownedSet = new Set(fridgeIngredients.map((item) => item.trim().toLowerCase()));
  const timerPresets = recipe.steps
    .map((s) => s.timerMinutes)
    .filter((m): m is number => typeof m === 'number' && m > 0);
  const presets = timerPresets.length > 0 ? timerPresets : [3, 5, recipe.prepMinutes];

  const faqs = getRecipeFaqs(recipe);
  const primaryCategory = recipe.categories[0] as Exclude<FilterTag, '全部'> | undefined;
  const primarySlug = primaryCategory ? TAG_TO_SLUG_MAP[primaryCategory] : undefined;

  const relatedRecipes = RECIPES.filter(
    (other) =>
      other.id !== recipe.id &&
      other.categories.some((cat) => recipe.categories.includes(cat))
  ).slice(0, 3);

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <article className="flex flex-col gap-6 md:gap-8 animate-fade-up">
      {/* Breadcrumb + back button */}
      <nav aria-label="面包屑导航" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-ink-muted dark:text-ink-muted-dark min-w-0">
          <a
            className="hover:text-primary font-semibold transition-colors shrink-0"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            今天吃啥
          </a>
          <span>/</span>
          {primaryCategory && primarySlug && (
            <>
              <a
                className="hover:text-primary font-semibold transition-colors shrink-0"
                href={`/collections/${primarySlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/collections/${primarySlug}`);
                }}
              >
                {primaryCategory}
              </a>
              <span>/</span>
            </>
          )}
          <span className="text-ink dark:text-ink-dark font-bold truncate">{recipe.title}</span>
        </div>

        <button
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-xs font-bold text-ink dark:text-ink-dark hover:border-primary/40 hover:text-primary transition-colors cursor-pointer"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回列表</span>
        </button>
      </nav>

      {/* Hero Dish Banner */}
      <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div
          className="lg:col-span-6 relative h-60 md:h-80 lg:h-auto min-h-[260px] overflow-hidden bg-surface-low dark:bg-surface-low-dark group cursor-zoom-in"
          onClick={() => setIsPhotoZoomed(true)}
        >
          <RecipePhoto
            alt={`${recipe.title}成品高清图`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            fallbackEmoji={recipe.fallbackEmoji}
            src={recipe.imageUrl}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
          <button
            aria-label="放大查看高清菜品图"
            className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 text-xs font-semibold transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsPhotoZoomed(true);
            }}
            type="button"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            <span>高清大图</span>
          </button>
        </div>

        <div className="lg:col-span-6 p-5 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary text-white text-xs font-bold">
                {recipe.badge}
              </span>
              {recipe.categories.map((cat) => {
                if (cat === '全部') return null;
                const slug = TAG_TO_SLUG_MAP[cat];
                return (
                  <a
                    className="px-3 py-1 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink-muted dark:text-ink-muted-dark hover:text-primary text-xs font-semibold transition-colors"
                    href={`/collections/${slug}`}
                    key={cat}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/collections/${slug}`);
                    }}
                  >
                    #{cat}
                  </a>
                );
              })}
            </div>

            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-ink dark:text-ink-dark">
              {recipe.title}
            </h1>
            <p className="text-sm md:text-base text-ink-muted dark:text-ink-muted-dark leading-relaxed">
              {recipe.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 tabular-nums">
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
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-xs md:text-sm font-bold shadow-tomato-glow active:scale-95 transition-all cursor-pointer"
              onClick={() => onAddToShopping(recipe)}
              type="button"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>加入买菜清单</span>
            </button>

            <button
              className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs md:text-sm font-bold border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-primary-container dark:bg-primary-container-dark border-primary/30 text-primary'
                  : 'bg-surface-low dark:bg-surface-high-dark border-transparent text-ink-muted dark:text-ink-muted-dark hover:text-primary'
              }`}
              onClick={() => onToggleFavorite(recipe.id)}
              type="button"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? '已收藏' : '收藏'}</span>
            </button>

            <button
              className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs md:text-sm font-bold border transition-colors cursor-pointer ${
                isRecent
                  ? 'bg-basil-container dark:bg-basil-container-dark border-basil/30 text-basil-on-container dark:text-basil-on-container-dark'
                  : 'bg-surface-low dark:bg-surface-high-dark border-transparent text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark'
              }`}
              onClick={() => onToggleRecent(recipe.id)}
              type="button"
            >
              <History className="w-4 h-4" />
              <span>{isRecent ? '最近吃过' : '标记吃过'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Ingredients + Timer & Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 md:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-ink dark:text-ink-dark">所需食材清单</h2>
              <span className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
                共 {recipe.ingredients.length} 项
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {recipe.ingredients.map((ing) => {
                const isOwned = ownedSet.has(ing.name.toLowerCase());
                return (
                  <li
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
                  </li>
                );
              })}
            </ul>
          </section>

          <CookingTimer defaultMinutes={presets[0]} presetMinutes={presets} />
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 md:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-ink dark:text-ink-dark">
                详细烹饪步骤（点击步骤打卡）
              </h2>
              <span className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
                已完成 {completedSteps.length} / {recipe.steps.length}
              </span>
            </div>

            <ol className="flex flex-col gap-3">
              {recipe.steps.map((step, index) => {
                const done = completedSteps.includes(index);
                return (
                  <li key={step.title}>
                    <button
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                        done
                          ? 'bg-basil-container/40 dark:bg-basil-container-dark/40 border-basil/30 opacity-80'
                          : 'bg-surface-low/50 dark:bg-surface-low-dark border-surface-border dark:border-surface-border-dark hover:border-primary/40'
                      }`}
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
                          <h3
                            className={`text-sm font-bold ${
                              done
                                ? 'line-through text-ink-muted dark:text-ink-muted-dark'
                                : 'text-ink dark:text-ink-dark'
                            }`}
                          >
                            {step.title}
                          </h3>
                          {step.timerMinutes && (
                            <span className="text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-surface-card dark:bg-surface-card-dark text-primary shrink-0">
                              约 {step.timerMinutes} 分钟
                            </span>
                          )}
                        </div>
                        <p className="text-xs md:text-sm leading-relaxed text-ink-muted dark:text-ink-muted-dark mt-1.5">
                          {step.detail}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="rounded-2xl bg-primary-container/50 dark:bg-primary-container-dark/40 border border-primary/20 p-4 flex items-start gap-3 mt-1">
              <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm leading-relaxed text-ink dark:text-ink-dark">
                <span className="font-bold text-primary">主厨小贴士：</span>
                {recipe.chefTip}
              </div>
            </div>
          </section>

          {/* Structured FAQ section (also powers FAQPage JSON-LD for GEO/SEO) */}
          <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 md:p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h2 className="text-base md:text-lg font-extrabold text-ink dark:text-ink-dark">
                烹饪常见问题解答
              </h2>
            </div>

            <dl className="flex flex-col gap-3">
              {faqs.map((faq) => (
                <div
                  className="p-4 rounded-2xl bg-surface-low/60 dark:bg-surface-low-dark border border-surface-border/70 dark:border-surface-border-dark"
                  key={faq.question}
                >
                  <dt className="text-xs md:text-sm font-bold text-ink dark:text-ink-dark">
                    {faq.question}
                  </dt>
                  <dd className="text-xs md:text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed mt-1.5">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {/* Related Recipes */}
      {relatedRecipes.length > 0 && (
        <section className="flex flex-col gap-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-extrabold text-ink dark:text-ink-dark">
              同风格推荐菜谱
            </h2>
            <a
              className="text-xs font-bold text-primary hover:underline"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              查看全部菜单 →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedRecipes.map((rel) => (
              <RecipeCard
                isFavorite={favoriteIdSet.has(rel.id)}
                isRecent={recentIdSet.has(rel.id)}
                key={rel.id}
                onAddToShopping={onAddToShopping}
                onOpenDetail={(r) => onNavigate(`/recipes/${r.id}`)}
                onToggleFavorite={onToggleFavorite}
                recipe={rel}
              />
            ))}
          </div>
        </section>
      )}

      {isPhotoZoomed && (
        <div
          aria-label="高清菜品大图预览"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 animate-fade-up"
          onClick={() => setIsPhotoZoomed(false)}
          role="dialog"
        >
          <button
            aria-label="退出高清大图"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            onClick={() => setIsPhotoZoomed(false)}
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
    </article>
  );
};

export default RecipeDetailPage;
