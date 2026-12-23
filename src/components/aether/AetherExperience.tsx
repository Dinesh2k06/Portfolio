"use client";

import { useCallback, useEffect, useState } from "react";
import { useAetherTheme } from "@/hooks/useAetherTheme";
import InitializationSequence from "./InitializationSequence";
import AetherNavigation from "./AetherNavigation";
import AetherHero from "./AetherHero";
import EngineeringArchives from "./EngineeringArchives";
import IntelligenceNetwork from "./IntelligenceNetwork";
import styles from "@/app/design-preview/preview.module.css";

const INIT_SESSION_KEY = "aether-init-seen";

export default function AetherExperience() {
  const { armorMode, setArmorMode, pulseCount, triggerPulse } = useAetherTheme();
  const [showInit, setShowInit] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(INIT_SESSION_KEY);
      if (!seen) {
        const timer = window.setTimeout(() => setShowInit(true), 0);
        return () => window.clearTimeout(timer);
      }
    } catch {
      /* ignore sessionStorage errors */
    }
  }, []);

  const handleInitComplete = useCallback(() => {
    setShowInit(false);
    try {
      sessionStorage.setItem(INIT_SESSION_KEY, "1");
    } catch {
      /* ignore sessionStorage errors */
    }
  }, []);

  return (
    <div className={styles.aetherRoot} data-armor={armorMode}>
      <div className={styles.aetherBackdrop} aria-hidden="true" />
      <div className={styles.aetherGrid} aria-hidden="true" />

      <InitializationSequence visible={showInit} onComplete={handleInitComplete} />

      <AetherNavigation armorMode={armorMode} onArmorChange={setArmorMode} />

      <main>
        <AetherHero
          armorMode={armorMode}
          pulseCount={pulseCount}
          onCoreClick={triggerPulse}
        />
        <EngineeringArchives armorMode={armorMode} />
        <IntelligenceNetwork />
      </main>
    </div>
  );
}
