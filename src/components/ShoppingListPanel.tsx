import React, { useState } from 'react';
import { Check, Plus, ShoppingBasket, Trash2 } from 'lucide-react';
import type { IngredientCategory, ShoppingItem } from '../types/kitchen';

export interface ShoppingListPanelProps {
  readonly items: readonly ShoppingItem[];
  readonly onToggleItem: (id: string) => void;
  readonly onRemoveItem: (id: string) => void;
  readonly onAddCustomItem: (name: string, category: IngredientCategory) => void;
  readonly onClearChecked: () => void;
  readonly onClearAll: () => void;
}

const CATEGORIES: readonly IngredientCategory[] = ['蔬菜', '肉蛋', '调料'];

export const ShoppingListPanel: React.FC<ShoppingListPanelProps> = ({
  items,
  onToggleItem,
  onRemoveItem,
  onAddCustomItem,
  onClearChecked,
  onClearAll,
}) => {
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<IngredientCategory>('蔬菜');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'全部' | IngredientCategory>(
    '全部'
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddCustomItem(newName, newCategory);
    setNewName('');
  };

  const checkedCount = items.filter((item) => item.checked).length;
  const remainingCount = items.length - checkedCount;

  const visibleCategories =
    activeCategoryFilter === '全部' ? CATEGORIES : [activeCategoryFilter];

  return (
    <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 md:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-primary-container dark:bg-primary-container-dark text-primary flex items-center justify-center">
            <ShoppingBasket className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-ink dark:text-ink-dark">
              分类买菜清单
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-muted-dark tabular-nums">
              待买 {remainingCount} 项 · 已勾选 {checkedCount} 项
            </p>
          </div>
        </div>

        {items.length > 0 && (
          <div className="flex items-center gap-2">
            {checkedCount > 0 && (
              <button
                className="px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink-muted dark:text-ink-muted-dark hover:text-primary transition-colors cursor-pointer"
                onClick={onClearChecked}
                type="button"
              >
                清除已购
              </button>
            )}
            <button
              className="px-3 py-1.5 rounded-full bg-surface-low dark:bg-surface-high-dark text-xs font-semibold text-ink-muted dark:text-ink-muted-dark hover:text-primary transition-colors cursor-pointer"
              onClick={onClearAll}
              type="button"
            >
              清空
            </button>
          </div>
        )}
      </div>

      {/* Quick add form */}
      <form className="flex flex-col sm:flex-row gap-2" onSubmit={handleAdd}>
        <input
          aria-label="手动添加买菜食材"
          className="flex-1 px-4 py-2.5 rounded-full bg-surface-low dark:bg-surface-low-dark border border-surface-border dark:border-surface-border-dark text-sm text-ink dark:text-ink-dark placeholder:text-ink-subtle dark:placeholder:text-ink-subtle-dark focus:outline-none focus:border-primary"
          onChange={(e) => setNewName(e.target.value)}
          placeholder="临时想买点啥？输入食材名称…"
          type="text"
          value={newName}
        />
        <div className="flex items-center gap-2">
          <select
            aria-label="选择食材分类"
            className="px-3.5 py-2.5 rounded-full bg-surface-low dark:bg-surface-low-dark border border-surface-border dark:border-surface-border-dark text-xs font-semibold text-ink dark:text-ink-dark focus:outline-none"
            onChange={(e) => setNewCategory(e.target.value as IngredientCategory)}
            value={newCategory}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer shrink-0"
            type="submit"
          >
            <Plus className="w-4 h-4" />
            <span>添加</span>
          </button>
        </div>
      </form>

      {/* Category tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {(['全部', ...CATEGORIES] as const).map((cat) => {
          const isActive = activeCategoryFilter === cat;
          const count =
            cat === '全部'
              ? items.length
              : items.filter((item) => item.category === cat).length;
          return (
            <button
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                isActive
                  ? 'bg-ink dark:bg-surface-card text-white dark:text-ink'
                  : 'bg-surface-low dark:bg-surface-low-dark text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark'
              }`}
              key={cat}
              onClick={() => setActiveCategoryFilter(cat)}
              type="button"
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Categorized item lists */}
      {items.length === 0 ? (
        <div className="py-10 text-center flex flex-col items-center gap-2">
          <span className="text-3xl">🧺</span>
          <p className="text-sm font-semibold text-ink dark:text-ink-dark">买菜清单还是空的</p>
          <p className="text-xs text-ink-muted dark:text-ink-muted-dark">
            在「今日推荐」或「冰箱清库存」点击加入买菜清单，这里会自动按菜品分类汇总
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {visibleCategories.map((category) => {
            const groupItems = items.filter((item) => item.category === category);
            if (groupItems.length === 0) return null;

            const badgeColor =
              category === '蔬菜'
                ? 'bg-basil-container dark:bg-basil-container-dark text-basil-on-container dark:text-basil-on-container-dark'
                : category === '肉蛋'
                  ? 'bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark'
                  : 'bg-surface-high dark:bg-surface-high-dark text-ink dark:text-ink-dark';

            return (
              <div className="flex flex-col gap-2.5" key={category}>
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeColor}`}>
                    {category}
                  </span>
                  <span className="text-[11px] text-ink-muted dark:text-ink-muted-dark tabular-nums">
                    {groupItems.filter((i) => !i.checked).length} / {groupItems.length} 待买
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-surface-border/70 dark:divide-surface-border-dark rounded-2xl border border-surface-border dark:border-surface-border-dark overflow-hidden">
                  {groupItems.map((item) => (
                    <div
                      className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                        item.checked
                          ? 'bg-surface-low/40 dark:bg-surface-low-dark/40 opacity-65'
                          : 'bg-surface-card dark:bg-surface-card-dark'
                      }`}
                      key={item.id}
                    >
                      <button
                        className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
                        onClick={() => onToggleItem(item.id)}
                        type="button"
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            item.checked
                              ? 'bg-basil border-basil text-white'
                              : 'border-ink-subtle dark:border-ink-subtle-dark'
                          }`}
                        >
                          {item.checked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`text-sm font-bold truncate ${
                                item.checked
                                  ? 'line-through text-ink-muted dark:text-ink-muted-dark'
                                  : 'text-ink dark:text-ink-dark'
                              }`}
                            >
                              {item.name}
                            </span>
                            <span className="text-xs text-ink-muted dark:text-ink-muted-dark shrink-0">
                              {item.amount}
                            </span>
                          </div>
                          <div className="text-[11px] text-ink-subtle dark:text-ink-subtle-dark truncate mt-0.5">
                            来自：{item.sourceRecipes.join('、')}
                          </div>
                        </div>
                      </button>

                      <button
                        aria-label={`删除 ${item.name}`}
                        className="p-1.5 text-ink-subtle hover:text-primary transition-colors cursor-pointer shrink-0"
                        onClick={() => onRemoveItem(item.id)}
                        type="button"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ShoppingListPanel;
