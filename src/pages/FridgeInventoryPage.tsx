import React, { useState } from 'react';
import { Plus, Refrigerator, Sparkles, Trash2 } from 'lucide-react';
import FridgeMatchCard from '../components/FridgeMatchCard';
import IngredientChip from '../components/IngredientChip';
import { PANTRY_CATALOG, RECIPES } from '../data/mockData';
import { useFridgeMatcher } from '../hooks/useFridgeMatcher';
import type { Recipe, RecipeIngredient } from '../types/kitchen';

export interface FridgeInventoryPageProps {
  readonly fridgeIngredients: readonly string[];
  readonly customIngredients: readonly string[];
  readonly onToggleIngredient: (ingredient: string) => void;
  readonly onAddCustomIngredient: (ingredient: string) => void;
  readonly onRemoveCustomIngredient: (ingredient: string) => void;
  readonly onClearFridge: () => void;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onAddMissingToShopping: (
    ingredients: readonly RecipeIngredient[],
    recipeTitle: string
  ) => void;
}

export const FridgeInventoryPage: React.FC<FridgeInventoryPageProps> = ({
  fridgeIngredients,
  customIngredients,
  onToggleIngredient,
  onAddCustomIngredient,
  onRemoveCustomIngredient,
  onClearFridge,
  onOpenDetail,
  onAddMissingToShopping,
}) => {
  const [customInput, setCustomInput] = useState('');
  const matches = useFridgeMatcher(RECIPES, fridgeIngredients);

  const readyNowCount = matches.filter((m) => m.canCookNow).length;
  const nearReadyMatches = matches.filter((m) => !m.canCookNow && m.matchPercent > 0);
  const readyMatches = matches.filter((m) => m.canCookNow);
  const displayMatches =
    fridgeIngredients.length === 0 ? matches : [...readyMatches, ...nearReadyMatches];

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    onAddCustomIngredient(customInput);
    setCustomInput('');
  };

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-bold tracking-widest uppercase text-basil">
            Fridge Inventory · 冰箱清库存
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink dark:text-ink-dark mt-1">
            看看冰箱里还有啥？
          </h1>
          <p className="text-xs md:text-sm text-ink-muted dark:text-ink-muted-dark mt-1">
            勾选家里现有食材，系统将按匹配度实时推荐现在就能开火的拿手菜。
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-basil-container dark:bg-basil-container-dark text-basil-on-container dark:text-basil-on-container-dark text-xs font-bold tabular-nums">
            <Refrigerator className="w-4 h-4 text-basil" />
            已选 {fridgeIngredients.length} 样 · 可做 {readyNowCount} 道
          </span>
          {fridgeIngredients.length > 0 && (
            <button
              aria-label="清空已选食材"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-surface-low dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-xs font-semibold text-ink-muted dark:text-ink-muted-dark hover:text-primary cursor-pointer"
              onClick={onClearFridge}
              type="button"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>清空</span>
            </button>
          )}
        </div>
      </section>

      {/* Pantry selection card */}
      <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 md:p-6 flex flex-col gap-5">
        <form className="flex gap-2" onSubmit={handleSubmitCustom}>
          <input
            aria-label="输入自定义冰箱食材"
            className="flex-1 px-4 py-2.5 rounded-full bg-surface-low dark:bg-surface-low-dark border border-surface-border dark:border-surface-border-dark text-sm text-ink dark:text-ink-dark placeholder:text-ink-subtle dark:placeholder:text-ink-subtle-dark focus:outline-none focus:border-basil"
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="自定义添加家里有的食材（如：牛肉、虾仁、豆腐…）"
            type="text"
            value={customInput}
          />
          <button
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-basil hover:bg-basil-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer shrink-0"
            type="submit"
          >
            <Plus className="w-4 h-4" />
            <span>添加食材</span>
          </button>
        </form>

        {customIngredients.length > 0 && (
          <div className="flex flex-col gap-2">
            <h2 className="text-xs font-bold text-ink-muted dark:text-ink-muted-dark">
              我添加的食材
            </h2>
            <div className="flex flex-wrap gap-2">
              {customIngredients.map((item) => (
                <IngredientChip
                  isCustom
                  key={item}
                  label={item}
                  onRemoveCustom={onRemoveCustomIngredient}
                  onToggle={onToggleIngredient}
                  selected={fridgeIngredients.includes(item)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PANTRY_CATALOG.map((group) => (
            <div className="flex flex-col gap-2.5" key={group.label}>
              <h2 className="text-xs font-bold text-ink dark:text-ink-dark">{group.label}</h2>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <IngredientChip
                    key={item}
                    label={item}
                    onToggle={onToggleIngredient}
                    selected={fridgeIngredients.includes(item)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real-time matched recipes */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-basil" />
            <h2 className="text-lg md:text-xl font-extrabold text-ink dark:text-ink-dark">
              {fridgeIngredients.length === 0
                ? '请选择上方食材开始智能配菜'
                : readyNowCount > 0
                  ? `现在就能做（${readyNowCount} 道）与高匹配推荐`
                  : '只差少量配料即可开锅'}
            </h2>
          </div>
          <span className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
            共匹配 {displayMatches.length} 道菜谱
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {displayMatches.map((match) => (
            <FridgeMatchCard
              key={match.recipe.id}
              match={match}
              onAddMissingToShopping={onAddMissingToShopping}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default FridgeInventoryPage;
