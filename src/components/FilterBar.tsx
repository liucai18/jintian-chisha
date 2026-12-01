import React from 'react';
import { Search, X } from 'lucide-react';
import { APP_META, FILTER_TAGS } from '../data/mockData';
import type { FilterTag } from '../types/kitchen';

export interface FilterBarProps {
  readonly activeFilter: FilterTag;
  readonly onSelectFilter: (tag: FilterTag) => void;
  readonly searchQuery: string;
  readonly onChangeSearch: (query: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  onSelectFilter,
  searchQuery,
  onChangeSearch,
}) => {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5">
        <div className="hidden md:flex flex-col gap-1">
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            {APP_META.greetingLabel}
          </span>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-ink dark:text-ink-dark">
            {APP_META.greetingTitle}
          </h1>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-ink-muted dark:text-ink-muted-dark absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            aria-label="搜索菜名或食材"
            className="w-full pl-10 pr-9 py-2.5 rounded-full bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-sm text-ink dark:text-ink-dark placeholder:text-ink-subtle dark:placeholder:text-ink-subtle-dark focus:outline-none focus:border-primary dark:focus:border-primary transition-colors shadow-sm"
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder={APP_META.searchPlaceholder}
            type="text"
            value={searchQuery}
          />
          {searchQuery && (
            <button
              aria-label="清除搜索"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-surface-low dark:bg-surface-high-dark text-ink-muted dark:text-ink-muted-dark flex items-center justify-center hover:text-ink dark:hover:text-ink-dark cursor-pointer"
              onClick={() => onChangeSearch('')}
              type="button"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0">
        {FILTER_TAGS.map((tag) => {
          const isActive = activeFilter === tag;
          return (
            <button
              className={`shrink-0 px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all cursor-pointer active:scale-95 ${
                isActive
                  ? 'bg-primary text-white shadow-tomato-glow'
                  : 'bg-surface-low dark:bg-surface-card-dark text-ink-muted dark:text-ink-muted-dark border border-surface-border/70 dark:border-surface-border-dark hover:bg-surface-high dark:hover:bg-surface-high-dark hover:text-ink dark:hover:text-ink-dark'
              }`}
              key={tag}
              onClick={() => onSelectFilter(tag)}
              type="button"
            >
              {tag}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default FilterBar;
