"use client";

import { useCallback, useEffect, useState } from "react";
import type { AetherThemeMode } from "@/data/aether-config";

const STORAGE_KEY = "aether-armor-theme";

export function useAetherTheme() {
  const [armorMode, setArmorModeState] = useState<AetherThemeMode>("superior");
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "superior" || saved === "classic") {
        const timer = window.setTimeout(() => setArmorModeState(saved), 0);
        return () => window.clearTimeout(timer);
      }
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const setArmorMode = useCallback((next: AetherThemeMode) => {
    setArmorModeState(next);
    setPulseCount((c) => c + 1);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore storage errors */
    }
  }, []);

  const triggerPulse = useCallback(() => {
    setPulseCount((c) => c + 1);
  }, []);

  return { armorMode, setArmorMode, pulseCount, triggerPulse };
}
