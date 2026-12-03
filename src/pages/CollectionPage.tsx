import React from 'react';
import { ArrowLeft } from 'lucide-react';
import RecipeCard from '../components/RecipeCard';
import { RECIPES } from '../data/mockData';
import {
  COLLECTION_PAGES,
  getRecipesForCollection,
  type CollectionMeta,
} from '../data/seoData';
import type { Recipe } from '../types/kitchen';

export interface CollectionPageProps {
  readonly collection: CollectionMeta;
  readonly favoriteIdSet: ReadonlySet<string>;
  readonly recentIdSet: ReadonlySet<string>;
  readonly onNavigate: (path: string) => void;
  readonly onOpenDetail: (recipe: Recipe) => void;
  readonly onToggleFavorite: (recipeId: string) => void;
  readonly onAddToShopping: (recipe: Recipe) => void;
}

export const CollectionPage: React.FC<CollectionPageProps> = ({
  collection,
  favoriteIdSet,
  recentIdSet,
  onNavigate,
  onOpenDetail,
  onToggleFavorite,
  onAddToShopping,
}) => {
  const recipes = getRecipesForCollection(RECIPES, collection);

  return (
    <div className="flex flex-col gap-6 md:gap-8 animate-fade-up">
      <nav aria-label="合集导航" className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-ink-muted dark:text-ink-muted-dark">
          <a
            className="hover:text-primary font-semibold transition-colors"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
          >
            今天吃啥
          </a>
          <span>/</span>
          <span className="text-ink dark:text-ink-dark font-bold">{collection.label}</span>
        </div>

        <a
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-xs font-bold text-ink dark:text-ink-dark hover:border-primary/40 hover:text-primary transition-colors"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>回到今日推荐</span>
        </a>
      </nav>

      <header className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-6 md:p-8 flex flex-col gap-3">
        <span className="text-xs font-bold tracking-widest uppercase text-primary">
          Recipe Collection · 精选主题合集
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-ink dark:text-ink-dark">
            {collection.label}菜谱推荐
          </h1>
          <span className="px-3 py-1 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark text-xs font-bold tabular-nums">
            共 {recipes.length} 道
          </span>
        </div>
        <p className="text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed max-w-3xl">
          {collection.intro}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {COLLECTION_PAGES.map((other) => {
            const active = other.slug === collection.slug;
            return (
              <a
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface-low dark:bg-surface-high-dark text-ink-muted dark:text-ink-muted-dark hover:text-primary'
                }`}
                href={`/collections/${other.slug}`}
                key={other.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/collections/${other.slug}`);
                }}
              >
                {other.label}
              </a>
            );
          })}
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
        {recipes.map((recipe) => (
          <RecipeCard
            isFavorite={favoriteIdSet.has(recipe.id)}
            isRecent={recentIdSet.has(recipe.id)}
            key={recipe.id}
            onAddToShopping={onAddToShopping}
            onOpenDetail={onOpenDetail}
            onToggleFavorite={onToggleFavorite}
            recipe={recipe}
          />
        ))}
      </section>
    </div>
  );
};

export default CollectionPage;
