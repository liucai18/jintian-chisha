export type TabKey = 'today' | 'fridge' | 'saved';

export type FilterTag =
  | '全部'
  | '15 分钟快手'
  | '下饭硬菜'
  | '清淡减脂'
  | '汤羹'
  | '一人食'
  | '两菜一汤'
  | '空气炸锅'
  | '电饭煲焖饭'
  | '微波炉快手';

export interface RecipeFaq {
  readonly question: string;
  readonly answer: string;
}

export type IngredientCategory = '蔬菜' | '肉蛋' | '调料';

export interface RecipeIngredient {
  readonly name: string;
  readonly amount: string;
  readonly category: IngredientCategory;
  readonly optional?: boolean;
}

export interface RecipeStep {
  readonly title: string;
  readonly detail: string;
  readonly timerMinutes?: number;
}

export interface Recipe {
  readonly id: string;
  readonly title: string;
  readonly tagline: string;
  readonly badge: string;
  readonly categories: readonly FilterTag[];
  readonly prepMinutes: number;
  readonly servings: string;
  readonly difficulty: '简单' | '家常' | '进阶';
  readonly imageUrl: string;
  readonly fallbackEmoji: string;
  readonly calories: number;
  readonly ingredients: readonly RecipeIngredient[];
  readonly steps: readonly RecipeStep[];
  readonly chefTip: string;
  readonly customFaqs?: readonly RecipeFaq[];
}

export interface ShoppingItem {
  readonly id: string;
  readonly name: string;
  readonly amount: string;
  readonly category: IngredientCategory;
  readonly checked: boolean;
  readonly sourceRecipes: readonly string[];
}

export interface RecentEatenEntry {
  readonly recipeId: string;
  readonly timestamp: number;
}

export interface PantryCatalogGroup {
  readonly label: string;
  readonly category: IngredientCategory;
  readonly items: readonly string[];
}
