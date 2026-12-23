"use client";

import type { AetherThemeMode } from "@/data/aether-config";
import styles from "@/app/design-preview/preview.module.css";

type ArmorThemeSwitchProps = {
  armorMode: AetherThemeMode;
  onChange: (mode: AetherThemeMode) => void;
};

export default function ArmorThemeSwitch({ armorMode, onChange }: ArmorThemeSwitchProps) {
  return (
    <div className={styles.armorSwitch} role="group" aria-label="AETHER theme mode">
      <button
        type="button"
        aria-pressed={armorMode === "superior"}
        className={`${styles.armorBtn} ${armorMode === "superior" ? styles.armorBtnActive : ""}`}
        onClick={() => onChange("superior")}
      >
        Superior
      </button>
      <button
        type="button"
        aria-pressed={armorMode === "classic"}
        className={`${styles.armorBtn} ${armorMode === "classic" ? styles.armorBtnActive : ""}`}
        onClick={() => onChange("classic")}
      >
        Classic
      </button>
    </div>
  );
}
