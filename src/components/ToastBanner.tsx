import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export interface ToastBannerProps {
  readonly message: string | null;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 w-full max-w-sm flex justify-center animate-fade-up">
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink dark:bg-surface-card text-white dark:text-ink text-xs font-semibold shadow-lg">
        <CheckCircle2 className="w-4 h-4 text-basil shrink-0" />
        <span className="truncate">{message}</span>
      </div>
    </div>
  );
};

export default ToastBanner;
