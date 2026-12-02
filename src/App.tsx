import React from 'react';
import DesktopSidebar from './components/DesktopSidebar';
import MobileBottomNav from './components/MobileBottomNav';
import MobileHeader from './components/MobileHeader';
import ToastBanner from './components/ToastBanner';
import { RECIPES } from './data/mockData';
import { COLLECTION_PAGES } from './data/seoData';
import { useKitchenApp } from './hooks/useKitchenApp';
import { usePwaInstall } from './hooks/usePwaInstall';
import { useRoutePath } from './hooks/useRoutePath';
import { useTheme } from './hooks/useTheme';
import CollectionPage from './pages/CollectionPage';
import FridgeInventoryPage from './pages/FridgeInventoryPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import SavedAndShoppingPage from './pages/SavedAndShoppingPage';
import TodayRecommendPage from './pages/TodayRecommendPage';
import type { Recipe, TabKey } from './types/kitchen';
import { trackEvent } from './utils/analytics';

export interface AppProps {
  readonly className?: string;
}

export const App: React.FC<AppProps> = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  const kitchen = useKitchenApp();
  const pwa = usePwaInstall();
  const { route, navigate, goBackOrHome } = useRoutePath();

  const handleInstallPwa = () => {
    void pwa.promptInstall();
  };

  const handleSelectTab = (tab: TabKey) => {
    kitchen.setActiveTab(tab);
    if (route.kind !== 'home') {
      navigate('/');
    }
  };

  const handleOpenRecipeDetail = (recipe: Recipe) => {
    trackEvent('recipe_open', { recipeId: recipe.id, title: recipe.title });
    navigate(`/recipes/${recipe.id}`);
  };

  const activeRecipe =
    route.kind === 'recipe'
      ? RECIPES.find((r) => r.id === route.recipeId) ?? null
      : null;

  const activeCollection =
    route.kind === 'collection'
      ? COLLECTION_PAGES.find((c) => c.slug === route.slug) ?? null
      : null;

  return (
    <div
      className={`min-h-screen bg-surface dark:bg-surface-dark text-ink dark:text-ink-dark transition-colors ${className}`}
    >
      <DesktopSidebar
        activeTab={kitchen.activeTab}
        avoidRecent={kitchen.avoidRecent}
        canInstallPrompt={pwa.canInstallPrompt}
        favoriteCount={kitchen.favorites.length}
        isDark={isDark}
        isIos={pwa.isIos}
        isOnline={pwa.isOnline}
        isStandalone={pwa.isStandalone}
        onInstallPwa={handleInstallPwa}
        onSelectTab={handleSelectTab}
        onToggleAvoidRecent={() => kitchen.setAvoidRecent((prev) => !prev)}
        onToggleTheme={toggleTheme}
        recentCount={kitchen.recentEaten.length}
        shoppingCount={kitchen.uncheckedShoppingCount}
        swReady={pwa.swReady}
      />

      <MobileHeader
        canInstallPrompt={pwa.canInstallPrompt}
        isDark={isDark}
        isOnline={pwa.isOnline}
        onInstallPwa={handleInstallPwa}
        onSelectTab={handleSelectTab}
        onToggleTheme={toggleTheme}
      />

      <main className="md:pl-72 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-8">
          {activeRecipe ? (
            <RecipeDetailPage
              favoriteIdSet={kitchen.favoriteIdSet}
              fridgeIngredients={kitchen.fridgeIngredients}
              isFavorite={kitchen.favoriteIdSet.has(activeRecipe.id)}
              isRecent={kitchen.recentIdSet.has(activeRecipe.id)}
              onAddToShopping={kitchen.addRecipeToShoppingList}
              onBack={goBackOrHome}
              onNavigate={navigate}
              onToggleFavorite={kitchen.toggleFavorite}
              onToggleRecent={kitchen.toggleRecentEaten}
              recentIdSet={kitchen.recentIdSet}
              recipe={activeRecipe}
            />
          ) : activeCollection ? (
            <CollectionPage
              collection={activeCollection}
              favoriteIdSet={kitchen.favoriteIdSet}
              onAddToShopping={kitchen.addRecipeToShoppingList}
              onNavigate={navigate}
              onOpenDetail={handleOpenRecipeDetail}
              onToggleFavorite={kitchen.toggleFavorite}
              recentIdSet={kitchen.recentIdSet}
            />
          ) : (
            <>
              {kitchen.activeTab === 'today' && (
                <TodayRecommendPage
                  activeFilter={kitchen.activeFilter}
                  avoidRecent={kitchen.avoidRecent}
                  favoriteIdSet={kitchen.favoriteIdSet}
                  filteredRecipes={kitchen.filteredRecipes}
                  isFlipping={kitchen.isFlipping}
                  onAddToShopping={kitchen.addRecipeToShoppingList}
                  onChangeSearch={kitchen.setSearchQuery}
                  onDrawRandom={kitchen.drawRandomRecipe}
                  onNavigate={navigate}
                  onOpenDetail={handleOpenRecipeDetail}
                  onSelectFilter={kitchen.setActiveFilter}
                  onToggleAvoidRecent={() => kitchen.setAvoidRecent((prev) => !prev)}
                  onToggleFavorite={kitchen.toggleFavorite}
                  recentCount={kitchen.recentEaten.length}
                  recentIdSet={kitchen.recentIdSet}
                  searchQuery={kitchen.searchQuery}
                  spotlightRecipe={kitchen.spotlightRecipe}
                />
              )}

              {kitchen.activeTab === 'fridge' && (
                <FridgeInventoryPage
                  customIngredients={kitchen.customIngredients}
                  fridgeIngredients={kitchen.fridgeIngredients}
                  onAddCustomIngredient={kitchen.addCustomFridgeIngredient}
                  onAddMissingToShopping={kitchen.addIngredientsToShoppingList}
                  onClearFridge={kitchen.clearFridgeIngredients}
                  onOpenDetail={handleOpenRecipeDetail}
                  onRemoveCustomIngredient={kitchen.removeCustomFridgeIngredient}
                  onToggleIngredient={kitchen.toggleFridgeIngredient}
                />
              )}

              {kitchen.activeTab === 'saved' && (
                <SavedAndShoppingPage
                  avoidRecent={kitchen.avoidRecent}
                  canInstallPrompt={pwa.canInstallPrompt}
                  favoriteRecipes={kitchen.favoriteRecipes}
                  isDark={isDark}
                  isIos={pwa.isIos}
                  isOnline={pwa.isOnline}
                  isStandalone={pwa.isStandalone}
                  onAddCustomShoppingItem={kitchen.addCustomShoppingItem}
                  onAddRecipeToShopping={kitchen.addRecipeToShoppingList}
                  onClearAllShopping={kitchen.clearAllShoppingItems}
                  onClearCheckedShopping={kitchen.clearCheckedShoppingItems}
                  onClearRecent={kitchen.clearRecentEaten}
                  onInstallPwa={handleInstallPwa}
                  onOpenDetail={handleOpenRecipeDetail}
                  onRemoveShoppingItem={kitchen.removeShoppingItem}
                  onToggleAvoidRecent={() => kitchen.setAvoidRecent((prev) => !prev)}
                  onToggleFavorite={kitchen.toggleFavorite}
                  onToggleRecent={kitchen.toggleRecentEaten}
                  onToggleShoppingItem={kitchen.toggleShoppingItem}
                  onToggleTheme={toggleTheme}
                  recentRecipes={kitchen.recentRecipes}
                  shoppingList={kitchen.shoppingList}
                  swReady={pwa.swReady}
                />
              )}
            </>
          )}
        </div>
      </main>

      <MobileBottomNav
        activeTab={kitchen.activeTab}
        onSelectTab={handleSelectTab}
        shoppingCount={kitchen.uncheckedShoppingCount}
      />

      <ToastBanner message={kitchen.toastMessage} />
    </div>
  );
};

export default App;
