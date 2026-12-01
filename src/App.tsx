import React from 'react';
import DesktopSidebar from './components/DesktopSidebar';
import MobileBottomNav from './components/MobileBottomNav';
import MobileHeader from './components/MobileHeader';
import RecipeDetailModal from './components/RecipeDetailModal';
import ToastBanner from './components/ToastBanner';
import { useKitchenApp } from './hooks/useKitchenApp';
import { usePwaInstall } from './hooks/usePwaInstall';
import { useTheme } from './hooks/useTheme';
import FridgeInventoryPage from './pages/FridgeInventoryPage';
import SavedAndShoppingPage from './pages/SavedAndShoppingPage';
import TodayRecommendPage from './pages/TodayRecommendPage';

export interface AppProps {
  readonly className?: string;
}

export const App: React.FC<AppProps> = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  const kitchen = useKitchenApp();
  const pwa = usePwaInstall();

  const handleInstallPwa = () => {
    void pwa.promptInstall();
  };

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
        onSelectTab={kitchen.setActiveTab}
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
        onSelectTab={kitchen.setActiveTab}
        onToggleTheme={toggleTheme}
      />

      <main className="md:pl-72 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-8">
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
              onOpenDetail={kitchen.setSelectedRecipe}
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
              onOpenDetail={kitchen.setSelectedRecipe}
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
              onOpenDetail={kitchen.setSelectedRecipe}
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
        </div>
      </main>

      <MobileBottomNav
        activeTab={kitchen.activeTab}
        onSelectTab={kitchen.setActiveTab}
        shoppingCount={kitchen.uncheckedShoppingCount}
      />

      <RecipeDetailModal
        fridgeIngredients={kitchen.fridgeIngredients}
        isFavorite={
          kitchen.selectedRecipe ? kitchen.favoriteIdSet.has(kitchen.selectedRecipe.id) : false
        }
        isRecent={
          kitchen.selectedRecipe ? kitchen.recentIdSet.has(kitchen.selectedRecipe.id) : false
        }
        onAddToShopping={kitchen.addRecipeToShoppingList}
        onClose={() => kitchen.setSelectedRecipe(null)}
        onToggleFavorite={kitchen.toggleFavorite}
        onToggleRecent={kitchen.toggleRecentEaten}
        recipe={kitchen.selectedRecipe}
      />

      <ToastBanner message={kitchen.toastMessage} />
    </div>
  );
};

export default App;
