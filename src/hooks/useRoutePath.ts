import { useCallback, useEffect, useMemo, useState } from 'react';
import { RECIPES } from '../data/mockData';
import { COLLECTION_PAGES, DEFAULT_SITE_URL } from '../data/seoData';

export type AppRoute =
  | { readonly kind: 'home' }
  | { readonly kind: 'recipe'; readonly recipeId: string }
  | { readonly kind: 'collection'; readonly slug: string };

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

function parseRoute(pathname: string): AppRoute {
  const clean = normalizePathname(pathname);
  if (clean.startsWith('/recipes/')) {
    const id = decodeURIComponent(clean.slice('/recipes/'.length));
    if (RECIPES.some((r) => r.id === id)) {
      return { kind: 'recipe', recipeId: id };
    }
  }
  if (clean.startsWith('/collections/')) {
    const slug = decodeURIComponent(clean.slice('/collections/'.length));
    if (COLLECTION_PAGES.some((c) => c.slug === slug)) {
      return { kind: 'collection', slug };
    }
  }
  return { kind: 'home' };
}

function updateHeadMeta(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute('content', description);
  }
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    const baseUrl = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');
    canonicalLink.setAttribute('href', `${baseUrl}${canonicalPath}`);
  }
}

export function useRoutePath() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = useMemo(() => parseRoute(pathname), [pathname]);

  useEffect(() => {
    if (route.kind === 'recipe') {
      const recipe = RECIPES.find((r) => r.id === route.recipeId);
      if (recipe) {
        updateHeadMeta(
          `${recipe.title}的做法（${recipe.prepMinutes}分钟）_今天吃啥`,
          `${recipe.title}：${recipe.tagline}。耗时 ${recipe.prepMinutes} 分钟，共 ${recipe.steps.length} 步，${recipe.chefTip}`,
          `/recipes/${recipe.id}`
        );
      }
      return;
    }

    if (route.kind === 'collection') {
      const col = COLLECTION_PAGES.find((c) => c.slug === route.slug);
      if (col) {
        updateHeadMeta(col.seoTitle, col.description, `/collections/${col.slug}`);
      }
      return;
    }

    updateHeadMeta(
      '今天吃啥 · 每日做菜灵感',
      '今天吃啥 · 温暖现代烟火气每日做菜推荐、冰箱清库存配菜与分类买菜清单，支持离线安装 PWA。',
      '/'
    );
  }, [route]);

  const navigate = useCallback((nextPath: string) => {
    const clean = normalizePathname(nextPath);
    if (normalizePathname(window.location.pathname) !== clean) {
      window.history.pushState(null, '', clean);
    }
    setPathname(clean);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBackOrHome = useCallback(() => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigate('/');
    }
  }, [navigate]);

  return { route, pathname, navigate, goBackOrHome } as const;
}
