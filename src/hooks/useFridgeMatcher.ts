import { useMemo } from 'react';
import type { Recipe, RecipeIngredient } from '../types/kitchen';

export interface FridgeMatchResult {
  readonly recipe: Recipe;
  readonly matchedIngredients: readonly RecipeIngredient[];
  readonly missingRequired: readonly RecipeIngredient[];
  readonly missingOptional: readonly RecipeIngredient[];
  readonly matchPercent: number;
  readonly canCookNow: boolean;
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

function isIngredientOwned(ingredientName: string, ownedSet: ReadonlySet<string>): boolean {
  const normalized = normalizeName(ingredientName);
  if (ownedSet.has(normalized)) return true;
  for (const owned of ownedSet) {
    if (normalized.includes(owned) || owned.includes(normalized)) {
      return true;
    }
  }
  return false;
}

export function useFridgeMatcher(
  recipes: readonly Recipe[],
  selectedIngredients: readonly string[]
): readonly FridgeMatchResult[] {
  return useMemo(() => {
    const ownedSet = new Set(selectedIngredients.map(normalizeName).filter(Boolean));

    const results: FridgeMatchResult[] = recipes.map((recipe) => {
      const matchedIngredients: RecipeIngredient[] = [];
      const missingRequired: RecipeIngredient[] = [];
      const missingOptional: RecipeIngredient[] = [];

      for (const ing of recipe.ingredients) {
        if (isIngredientOwned(ing.name, ownedSet)) {
          matchedIngredients.push(ing);
        } else if (ing.optional) {
          missingOptional.push(ing);
        } else {
          missingRequired.push(ing);
        }
      }

      const requiredTotal = recipe.ingredients.filter((item) => !item.optional).length || 1;
      const matchedRequiredCount = requiredTotal - missingRequired.length;
      const matchPercent =
        selectedIngredients.length === 0
          ? 0
          : Math.round((matchedRequiredCount / requiredTotal) * 100);

      const canCookNow = selectedIngredients.length > 0 && missingRequired.length === 0;

      return {
        recipe,
        matchedIngredients,
        missingRequired,
        missingOptional,
        matchPercent,
        canCookNow,
      };
    });

    return [...results].sort((a, b) => {
      if (a.canCookNow !== b.canCookNow) return a.canCookNow ? -1 : 1;
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      if (a.missingRequired.length !== b.missingRequired.length) {
        return a.missingRequired.length - b.missingRequired.length;
      }
      return a.recipe.prepMinutes - b.recipe.prepMinutes;
    });
  }, [recipes, selectedIngredients]);
}
