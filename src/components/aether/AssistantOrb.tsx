"use client";

import type { AssistantVisualState } from "@/hooks/useAetherAssistant";
import styles from "@/app/design-preview/preview.module.css";

const STATE_LABEL: Record<AssistantVisualState, string> = {
  idle: "IDLE",
  listening: "LISTENING",
  processing: "PROCESSING",
  speaking: "SPEAKING",
  unavailable: "TEXT MODE",
};

export default function AssistantOrb({ state }: { state: AssistantVisualState }) {
  return (
    <div className={styles.orbWrap} data-orb-state={state} aria-label={`Assistant state: ${STATE_LABEL[state]}`}>
      <div className={styles.orbRing} aria-hidden="true" />
      <div className={styles.orbCore} aria-hidden="true">
        {state === "listening" && (
          <div className={styles.orbBars}>
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
      <span className={styles.orbStatusText}>{STATE_LABEL[state]}</span>
    </div>
  );
}
