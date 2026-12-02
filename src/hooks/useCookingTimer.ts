import { useCallback, useEffect, useRef, useState } from 'react';
import { trackEvent } from '../utils/analytics';

function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.08, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.36);
    });
  } catch {
    // Ignore audio context restriction
  }
}

export function useCookingTimer(defaultMinutes = 5) {
  const [totalSeconds, setTotalSeconds] = useState(defaultMinutes * 60);
  const [secondsLeft, setSecondsLeft] = useState(defaultMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsFinished(true);
          playCompletionChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  const startPreset = useCallback((minutes: number) => {
    const secs = Math.max(1, Math.round(minutes * 60));
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    setIsFinished(false);
    setIsRunning(true);
    trackEvent('cooking_timer_start', { minutes });
  }, []);

  const toggle = useCallback(() => {
    setIsFinished(false);
    setIsRunning((prev) => {
      if (!prev) {
        if (secondsLeft === 0) {
          setSecondsLeft(totalSeconds);
        }
        trackEvent('cooking_timer_start', { minutes: Math.round(totalSeconds / 60) });
      }
      return !prev;
    });
  }, [secondsLeft, totalSeconds]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsFinished(false);
    setSecondsLeft(totalSeconds);
  }, [totalSeconds]);

  const minutesText = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secondsText = String(secondsLeft % 60).padStart(2, '0');
  const progress = totalSeconds > 0 ? Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100) : 0;

  return {
    totalSeconds,
    secondsLeft,
    formattedTime: `${minutesText}:${secondsText}`,
    progress,
    isRunning,
    isFinished,
    startPreset,
    toggle,
    reset,
  } as const;
}
