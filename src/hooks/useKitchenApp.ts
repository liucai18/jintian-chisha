import { useCallback, useMemo, useRef, useState } from 'react';
import { DEFAULT_FRIDGE_INGREDIENTS, RECIPES } from '../data/mockData';
import type {
  FilterTag,
  IngredientCategory,
  RecentEatenEntry,
  Recipe,
  RecipeIngredient,
  ShoppingItem,
  TabKey,
} from '../types/kitchen';
import { useLocalStorage } from './useLocalStorage';
import { trackEvent } from '../utils/analytics';

const INITIAL_SHOPPING_LIST: readonly ShoppingItem[] = [
  {
    id: '牛肉',
    name: '牛肉',
    amount: '180g（切片）',
    category: '肉蛋',
    checked: false,
    sourceRecipes: ['番茄滑蛋牛肉饭'],
  },
  {
    id: '番茄',
    name: '番茄',
    amount: '2 个（切块）',
    category: '蔬菜',
    checked: false,
    sourceRecipes: ['番茄滑蛋牛肉饭'],
  },
  {
    id: '鸡蛋',
    name: '鸡蛋',
    amount: '3 个',
    category: '肉蛋',
    checked: false,
    sourceRecipes: ['番茄滑蛋牛肉饭'],
  },
  {
    id: '西兰花',
    name: '西兰花',
    amount: '1 颗（掰小朵）',
    category: '蔬菜',
    checked: false,
    sourceRecipes: ['蒜蓉西兰花炒虾仁'],
  },
  {
    id: '生抽',
    name: '生抽',
    amount: '2 勺',
    category: '调料',
    checked: true,
    sourceRecipes: ['番茄滑蛋牛肉饭'],
  },
];

const INITIAL_RECENT_EATEN: readonly RecentEatenEntry[] = [
  { recipeId: 'grandma-braised-pork', timestamp: Date.now() - 86400_000 },
  { recipeId: 'scallion-oil-noodles', timestamp: Date.now() - 172800_000 },
];

export function useKitchenApp() {
  const [activeTab, setActiveTab] = useLocalStorage<TabKey>('jintian-chisha-tab', 'today');
  const [activeFilter, setActiveFilter] = useState<FilterTag>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [avoidRecent, setAvoidRecent] = useLocalStorage<boolean>('jintian-chisha-avoid-recent', true);

  const [favorites, setFavorites] = useLocalStorage<readonly string[]>('jintian-chisha-favorites', [
    'tomato-egg-beef-rice',
    'garlic-broccoli-shrimp',
  ]);
  const [recentEaten, setRecentEaten] = useLocalStorage<readonly RecentEatenEntry[]>(
    'jintian-chisha-recent',
    INITIAL_RECENT_EATEN
  );
  const [fridgeIngredients, setFridgeIngredients] = useLocalStorage<readonly string[]>(
    'jintian-chisha-fridge',
    DEFAULT_FRIDGE_INGREDIENTS
  );
  const [customIngredients, setCustomIngredients] = useLocalStorage<readonly string[]>(
    'jintian-chisha-custom-ingredients',
    []
  );
  const [shoppingList, setShoppingList] = useLocalStorage<readonly ShoppingItem[]>(
    'jintian-chisha-shopping',
    INITIAL_SHOPPING_LIST
  );

  const [spotlightId, setSpotlightId] = useState<string>(RECIPES[0].id);
  const [isFlipping, setIsFlipping] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const recentIdSet = useMemo(
    () => new Set(recentEaten.map((entry) => entry.recipeId)),
    [recentEaten]
  );

  const favoriteIdSet = useMemo(() => new Set(favorites), [favorites]);

  const filteredRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RECIPES.filter((recipe) => {
      const matchesFilter = activeFilter === '全部' || recipe.categories.includes(activeFilter);
      const matchesQuery =
        q === '' ||
        recipe.title.toLowerCase().includes(q) ||
        recipe.tagline.toLowerCase().includes(q) ||
        recipe.ingredients.some((ing) => ing.name.toLowerCase().includes(q));
      const notRecentlyEaten = !avoidRecent || !recentIdSet.has(recipe.id);
      return matchesFilter && matchesQuery && notRecentlyEaten;
    });
  }, [activeFilter, searchQuery, avoidRecent, recentIdSet]);

  const spotlightRecipe = useMemo(() => {
    return RECIPES.find((r) => r.id === spotlightId) ?? RECIPES[0];
  }, [spotlightId]);

  const drawRandomRecipe = useCallback(() => {
    const basePool = filteredRecipes.length > 0 ? filteredRecipes : RECIPES;
    const candidates = basePool.filter((r) => r.id !== spotlightId);
    const pool = candidates.length > 0 ? candidates : basePool;
    const picked = pool[Math.floor(Math.random() * pool.length)];

    setIsFlipping(true);
    window.setTimeout(() => {
      setSpotlightId(picked.id);
    }, 170);
    window.setTimeout(() => {
      setIsFlipping(false);
    }, 430);
    showToast(`今日翻牌选中：${picked.title}`);
    trackEvent('random_draw', { dish: picked.title, filter: activeFilter });
  }, [filteredRecipes, spotlightId, showToast, activeFilter]);

  const selectFilterTag = useCallback((tag: FilterTag) => {
    setActiveFilter(tag);
    trackEvent('filter_select', { tag });
  }, []);

  const selectTabKey = useCallback(
    (tab: TabKey) => {
      setActiveTab(tab);
      trackEvent('tab_switch', { tab });
    },
    [setActiveTab]
  );

  const toggleFavorite = useCallback(
    (recipeId: string) => {
      const recipe = RECIPES.find((r) => r.id === recipeId);
      setFavorites((prev) => {
        const exists = prev.includes(recipeId);
        trackEvent('toggle_favorite', {
          recipeId,
          title: recipe?.title ?? recipeId,
          action: exists ? 'remove' : 'add',
        });
        if (exists) {
          showToast(recipe ? `已取消收藏「${recipe.title}」` : '已取消收藏');
          return prev.filter((id) => id !== recipeId);
        }
        showToast(recipe ? `已收藏「${recipe.title}」` : '已加入收藏');
        return [recipeId, ...prev];
      });
    },
    [setFavorites, showToast]
  );

  const toggleRecentEaten = useCallback(
    (recipeId: string) => {
      const recipe = RECIPES.find((r) => r.id === recipeId);
      setRecentEaten((prev) => {
        const exists = prev.some((entry) => entry.recipeId === recipeId);
        trackEvent('toggle_recent_eaten', {
          recipeId,
          title: recipe?.title ?? recipeId,
          action: exists ? 'remove' : 'add',
        });
        if (exists) {
          showToast(recipe ? `已将「${recipe.title}」移出最近吃过` : '已移出最近吃过');
          return prev.filter((entry) => entry.recipeId !== recipeId);
        }
        showToast(recipe ? `已标记「${recipe.title}」为最近吃过，推荐将自动避开` : '已记入最近吃过');
        return [{ recipeId, timestamp: Date.now() }, ...prev];
      });
    },
    [setRecentEaten, showToast]
  );

  const clearRecentEaten = useCallback(() => {
    setRecentEaten([]);
    showToast('已清空最近吃过记录');
  }, [setRecentEaten, showToast]);

  const addIngredientsToShoppingList = useCallback(
    (ingredientsToAdd: readonly RecipeIngredient[], recipeTitle: string) => {
      if (ingredientsToAdd.length === 0) return;
      setShoppingList((prev) => {
        const map = new Map<string, ShoppingItem>();
        prev.forEach((item) => map.set(item.id, item));

        for (const ing of ingredientsToAdd) {
          const existing = map.get(ing.name);
          if (existing) {
            const sources = existing.sourceRecipes.includes(recipeTitle)
              ? existing.sourceRecipes
              : [...existing.sourceRecipes, recipeTitle];
            map.set(ing.name, {
              ...existing,
              checked: false,
              sourceRecipes: sources,
            });
          } else {
            map.set(ing.name, {
              id: ing.name,
              name: ing.name,
              amount: ing.amount,
              category: ing.category,
              checked: false,
              sourceRecipes: [recipeTitle],
            });
          }
        }
        return Array.from(map.values());
      });
      showToast(`已将「${recipeTitle}」${ingredientsToAdd.length} 样食材加入买菜清单`);
      trackEvent('add_to_shopping_list', {
        recipe: recipeTitle,
        count: ingredientsToAdd.length,
      });
    },
    [setShoppingList, showToast]
  );

  const addRecipeToShoppingList = useCallback(
    (recipe: Recipe) => {
      addIngredientsToShoppingList(recipe.ingredients, recipe.title);
    },
    [addIngredientsToShoppingList]
  );

  const addCustomShoppingItem = useCallback(
    (name: string, category: IngredientCategory, amount = '适量') => {
      const trimmed = name.trim();
      if (!trimmed) return;
      setShoppingList((prev) => {
        const existing = prev.find((item) => item.id === trimmed);
        if (existing) {
          return prev.map((item) => (item.id === trimmed ? { ...item, checked: false } : item));
        }
        return [
          {
            id: trimmed,
            name: trimmed,
            amount,
            category,
            checked: false,
            sourceRecipes: ['手动添加'],
          },
          ...prev,
        ];
      });
      showToast(`已添加「${trimmed}」到买菜清单`);
    },
    [setShoppingList, showToast]
  );

  const toggleShoppingItem = useCallback(
    (id: string) => {
      setShoppingList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
      );
    },
    [setShoppingList]
  );

  const removeShoppingItem = useCallback(
    (id: string) => {
      setShoppingList((prev) => prev.filter((item) => item.id !== id));
    },
    [setShoppingList]
  );

  const clearCheckedShoppingItems = useCallback(() => {
    setShoppingList((prev) => prev.filter((item) => !item.checked));
    showToast('已清除已勾选的食材');
  }, [setShoppingList, showToast]);

  const clearAllShoppingItems = useCallback(() => {
    setShoppingList([]);
    showToast('已清空买菜清单');
  }, [setShoppingList, showToast]);

  const toggleFridgeIngredient = useCallback(
    (ingredient: string) => {
      setFridgeIngredients((prev) => {
        const exists = prev.includes(ingredient);
        trackEvent('fridge_ingredient', {
          ingredient,
          action: exists ? 'remove' : 'add',
        });
        return exists
          ? prev.filter((item) => item !== ingredient)
          : [...prev, ingredient];
      });
    },
    [setFridgeIngredients]
  );

  const addCustomFridgeIngredient = useCallback(
    (ingredient: string) => {
      const trimmed = ingredient.trim();
      if (!trimmed) return;
      setCustomIngredients((prev) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
      setFridgeIngredients((prev) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
      trackEvent('fridge_ingredient', {
        ingredient: trimmed,
        action: 'custom_add',
      });
      showToast(`已加入冰箱食材「${trimmed}」`);
    },
    [setCustomIngredients, setFridgeIngredients, showToast]
  );

  const removeCustomFridgeIngredient = useCallback(
    (ingredient: string) => {
      setCustomIngredients((prev) => prev.filter((item) => item !== ingredient));
      setFridgeIngredients((prev) => prev.filter((item) => item !== ingredient));
    },
    [setCustomIngredients, setFridgeIngredients]
  );

  const clearFridgeIngredients = useCallback(() => {
    setFridgeIngredients([]);
    showToast('已清空已选冰箱食材');
  }, [setFridgeIngredients, showToast]);

  const uncheckedShoppingCount = useMemo(
    () => shoppingList.filter((item) => !item.checked).length,
    [shoppingList]
  );

  const favoriteRecipes = useMemo(
    () => RECIPES.filter((r) => favoriteIdSet.has(r.id)),
    [favoriteIdSet]
  );

  const recentRecipes = useMemo(() => {
    return recentEaten
      .map((entry) => {
        const recipe = RECIPES.find((r) => r.id === entry.recipeId);
        return recipe ? { recipe, timestamp: entry.timestamp } : null;
      })
      .filter((item): item is { recipe: Recipe; timestamp: number } => item !== null);
  }, [recentEaten]);

  return {
    activeTab,
    setActiveTab: selectTabKey,
    activeFilter,
    setActiveFilter: selectFilterTag,
    searchQuery,
    setSearchQuery,
    avoidRecent,
    setAvoidRecent,
    favorites,
    favoriteIdSet,
    favoriteRecipes,
    recentEaten,
    recentIdSet,
    recentRecipes,
    fridgeIngredients,
    customIngredients,
    shoppingList,
    uncheckedShoppingCount,
    filteredRecipes,
    spotlightRecipe,
    isFlipping,
    selectedRecipe,
    setSelectedRecipe,
    toastMessage,
    drawRandomRecipe,
    toggleFavorite,
    toggleRecentEaten,
    clearRecentEaten,
    addRecipeToShoppingList,
    addIngredientsToShoppingList,
    addCustomShoppingItem,
    toggleShoppingItem,
    removeShoppingItem,
    clearCheckedShoppingItems,
    clearAllShoppingItems,
    toggleFridgeIngredient,
    addCustomFridgeIngredient,
    removeCustomFridgeIngredient,
    clearFridgeIngredients,
  } as const;
}
