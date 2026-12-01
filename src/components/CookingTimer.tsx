import React from 'react';
import { BellRing, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useCookingTimer } from '../hooks/useCookingTimer';

export interface CookingTimerProps {
  readonly presetMinutes: readonly number[];
  readonly defaultMinutes?: number;
}

export const CookingTimer: React.FC<CookingTimerProps> = ({
  presetMinutes,
  defaultMinutes = 5,
}) => {
  const {
    formattedTime,
    progress,
    isRunning,
    isFinished,
    startPreset,
    toggle,
    reset,
  } = useCookingTimer(defaultMinutes);

  const uniquePresets = Array.from(new Set(presetMinutes)).slice(0, 4);

  return (
    <div className="rounded-2xl bg-surface-low dark:bg-surface-low-dark border border-surface-border dark:border-surface-border-dark p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-primary-container dark:bg-primary-container-dark text-primary flex items-center justify-center">
            {isFinished ? (
              <BellRing className="w-4 h-4 animate-bounce" />
            ) : (
              <Timer className="w-4 h-4" />
            )}
          </span>
          <div>
            <div className="text-xs font-bold text-ink dark:text-ink-dark">
              烹饪计时器
            </div>
            <div className="text-[11px] text-ink-muted dark:text-ink-muted-dark">
              {isFinished ? '时间到！记得关火或翻面' : '点选步骤时长或手动启停'}
            </div>
          </div>
        </div>

        <div className="text-2xl font-extrabold tracking-tight tabular-nums text-ink dark:text-ink-dark">
          {formattedTime}
        </div>
      </div>

      <div className="w-full h-1.5 rounded-full bg-surface-high dark:bg-surface-high-dark overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isFinished ? 'bg-basil' : 'bg-primary'
          }`}
          style={{ width: `${isFinished ? 100 : progress}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {uniquePresets.map((mins) => (
            <button
              className="px-2.5 py-1 rounded-full bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-xs font-semibold tabular-nums text-ink-muted dark:text-ink-muted-dark hover:border-primary hover:text-primary transition-colors cursor-pointer"
              key={mins}
              onClick={() => startPreset(mins)}
              type="button"
            >
              {mins} 分
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
            onClick={toggle}
            type="button"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? '暂停' : '开始'}</span>
          </button>
          <button
            aria-label="重置计时器"
            className="w-8 h-8 rounded-full bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark flex items-center justify-center cursor-pointer"
            onClick={reset}
            type="button"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookingTimer;
