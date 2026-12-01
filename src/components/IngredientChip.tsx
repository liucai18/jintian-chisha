import React from 'react';
import { Check, X } from 'lucide-react';

export interface IngredientChipProps {
  readonly label: string;
  readonly selected: boolean;
  readonly isCustom?: boolean;
  readonly onToggle: (label: string) => void;
  readonly onRemoveCustom?: (label: string) => void;
}

export const IngredientChip: React.FC<IngredientChipProps> = ({
  label,
  selected,
  isCustom = false,
  onToggle,
  onRemoveCustom,
}) => {
  return (
    <div
      className={`inline-flex items-center rounded-full border text-xs font-semibold transition-all ${
        selected
          ? 'bg-basil-container dark:bg-basil-container-dark border-basil/40 text-basil-on-container dark:text-basil-on-container-dark shadow-sm'
          : 'bg-surface-card dark:bg-surface-card-dark border-surface-border dark:border-surface-border-dark text-ink-muted dark:text-ink-muted-dark hover:border-basil/40 hover:text-ink dark:hover:text-ink-dark'
      }`}
    >
      <button
        className="inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer"
        onClick={() => onToggle(label)}
        type="button"
      >
        {selected && <Check className="w-3.5 h-3.5 text-basil" />}
        <span>{label}</span>
      </button>
      {isCustom && onRemoveCustom && (
        <button
          aria-label={`删除自定义食材 ${label}`}
          className="pr-2.5 pl-0.5 py-1.5 text-ink-subtle hover:text-primary cursor-pointer"
          onClick={() => onRemoveCustom(label)}
          type="button"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};

export default IngredientChip;
