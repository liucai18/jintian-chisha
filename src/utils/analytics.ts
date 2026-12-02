export type UmamiEventData = Readonly<Record<string, string | number | boolean>>;

interface UmamiTracker {
  readonly track: (eventName: string, data?: UmamiEventData) => void;
}

declare global {
  interface Window {
    umami?: UmamiTracker;
  }
}

/**
 * Sends a custom interaction event to Umami Cloud when the script is loaded.
 * Fails silently offline or when blocked by content blockers.
 */
export function trackEvent(eventName: string, data?: UmamiEventData): void {
  try {
    if (typeof window !== 'undefined' && typeof window.umami?.track === 'function') {
      window.umami.track(eventName, data);
    }
  } catch {
    // Ignore analytics errors
  }
}
