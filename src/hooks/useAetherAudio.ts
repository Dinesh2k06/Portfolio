"use client";

import { useCallback, useRef, useState } from "react";

export type AetherTone = "open" | "theme" | "nav" | "close";

export function useAetherAudio() {
  // Muted by default per requirements
  const [soundEnabled, setSoundEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  const playTone = useCallback(
    (kind: AetherTone) => {
      if (!soundEnabled || typeof window === "undefined") return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      try {
        if (!ctxRef.current) ctxRef.current = new AudioCtx();
        const ctx = ctxRef.current;
        if (ctx.state === "suspended") void ctx.resume();

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const freqs: Record<AetherTone, [number, number]> = {
          open: [440, 660],
          theme: [523.25, 783.99],
          nav: [587.33, 880],
          close: [493.88, 329.63],
        };
        const [f1, f2] = freqs[kind];
        osc.type = "sine";
        osc.frequency.setValueAtTime(f1, now);
        osc.frequency.exponentialRampToValueAtTime(f2, now + 0.11);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

        osc.start(now);
        osc.stop(now + 0.16);
      } catch {
        /* ignore audio failures */
      }
    },
    [soundEnabled]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  return { soundEnabled, toggleSound, playTone };
}
