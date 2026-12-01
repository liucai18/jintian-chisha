import React from 'react';
import { CheckCircle2, Download, Share, Smartphone, Wifi, WifiOff } from 'lucide-react';

export interface PwaStatusCardProps {
  readonly canInstallPrompt: boolean;
  readonly isStandalone: boolean;
  readonly isIos: boolean;
  readonly isOnline: boolean;
  readonly swReady: boolean;
  readonly compact?: boolean;
  readonly onInstall: () => void;
}

export const PwaStatusCard: React.FC<PwaStatusCardProps> = ({
  canInstallPrompt,
  isStandalone,
  isIos,
  isOnline,
  swReady,
  compact = false,
  onInstall,
}) => {
  if (compact) {
    return (
      <div className="flex flex-col gap-2">
        {canInstallPrompt && (
          <button
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm active:scale-95 transition-all cursor-pointer"
            onClick={onInstall}
            type="button"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>安装「今天吃啥」到桌面</span>
          </button>
        )}
        <div className="flex items-center justify-between px-3.5 py-2 rounded-2xl bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark text-[11px] text-ink-muted dark:text-ink-muted-dark">
          <span className="flex items-center gap-1.5">
            {isOnline ? (
              <Wifi className="w-3.5 h-3.5 text-basil" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 text-primary" />
            )}
            <span>{isOnline ? (swReady ? 'PWA 离线就绪' : '在线运行中') : '离线模式运行中'}</span>
          </span>
          {isStandalone && (
            <span className="text-basil font-semibold">独立应用</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <section className="rounded-card bg-surface-card dark:bg-surface-card-dark border border-surface-border dark:border-surface-border-dark shadow-kitchen dark:shadow-kitchen-dark p-5 flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-basil-container dark:bg-basil-container-dark text-basil flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-ink dark:text-ink-dark">
              装到手机或电脑桌面（PWA）
            </h2>
            <p className="text-[11px] text-ink-muted dark:text-ink-muted-dark">
              {isOnline
                ? swReady
                  ? '离线缓存已就绪，断网也能翻菜谱、看买菜清单'
                  : '支持安装为独立全屏应用'
                : '当前处于离线状态，本地菜谱与买菜清单正常可用'}
            </p>
          </div>
        </div>

        <span
          className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
            isOnline
              ? 'bg-basil-container dark:bg-basil-container-dark text-basil-on-container dark:text-basil-on-container-dark'
              : 'bg-primary-container dark:bg-primary-container-dark text-primary-on-container dark:text-primary-on-container-dark'
          }`}
        >
          {isOnline ? '在线' : '离线模式'}
        </span>
      </div>

      {isStandalone ? (
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-basil-container/70 dark:bg-basil-container-dark/70 text-basil-on-container dark:text-basil-on-container-dark text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-basil shrink-0" />
          <span>已安装为独立桌面应用，可离线随时使用</span>
        </div>
      ) : canInstallPrompt ? (
        <button
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-tomato-glow active:scale-95 transition-all cursor-pointer"
          onClick={onInstall}
          type="button"
        >
          <Download className="w-4 h-4" />
          <span>一键安装到桌面 / 主屏幕</span>
        </button>
      ) : isIos ? (
        <div className="px-3.5 py-2.5 rounded-2xl bg-surface-low dark:bg-surface-low-dark text-xs text-ink-muted dark:text-ink-muted-dark leading-relaxed flex items-start gap-2">
          <Share className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span>
            iPhone / iPad 安装：在 <strong className="text-ink dark:text-ink-dark">Safari</strong>{' '}
            浏览器点击底部分享图标，选择「<strong className="text-ink dark:text-ink-dark">添加到主屏幕</strong>」即可全屏使用。
          </span>
        </div>
      ) : (
        <div className="px-3.5 py-2.5 rounded-2xl bg-surface-low dark:bg-surface-low-dark text-xs text-ink-muted dark:text-ink-muted-dark leading-relaxed">
          部署到 HTTPS 网址后，可通过 Chrome / Edge 地址栏「安装应用」或 Safari「添加到主屏幕」装到桌面。
        </div>
      )}
    </section>
  );
};

export default PwaStatusCard;
