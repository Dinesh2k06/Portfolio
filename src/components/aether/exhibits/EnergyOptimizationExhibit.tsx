"use client";

import { useMemo, useState } from "react";
import { Power, Sparkles, Zap } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

type Equipment = {
  id: string;
  name: string;
  kw: number;
};

const EQUIPMENT: Equipment[] = [
  { id: "cnc", name: "CNC Mill A", kw: 18 },
  { id: "comp", name: "Air Compressor", kw: 14 },
  { id: "hvac", name: "HVAC Zone 2", kw: 11 },
  { id: "conv", name: "Assembly Line", kw: 9 },
];

export default function EnergyOptimizationExhibit() {
  const [activeIds, setActiveIds] = useState<string[]>(["cnc", "comp", "hvac"]);

  const toggle = (id: string) => {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const metrics = useMemo(() => {
    const totalKw = EQUIPMENT.filter((e) => activeIds.includes(e.id)).reduce(
      (sum, e) => sum + e.kw,
      0
    );
    const recommendation =
      totalKw >= 38
        ? "Peak load detected: consider staggering Air Compressor & CNC Mill shifts."
        : totalKw >= 20
          ? "Balanced synthetic load: schedule non-urgent runs in off-peak windows."
          : "Low synthetic load: equipment operating within baseline window.";
    return { totalKw, activeCount: activeIds.length, recommendation };
  }, [activeIds]);

  return (
    <div className={styles.exhibitBox}>
      <div className={styles.exhibitBanner}>
        <span className={styles.exhibitSimLabel}>
          <Sparkles size={12} /> DECISION-SUPPORT PROTOTYPE · NOT LIVE INDUSTRIAL CONTROL
        </span>
        <span>CSV &amp; Synthetic Equipment Model</span>
      </div>

      <div className={styles.exhibitGrid}>
        <div className={styles.exhibitVisual}>
          <div style={{ font: "700 11px var(--mono)", color: "var(--a-muted)" }}>
            FACILITY EQUIPMENT NODES (CLICK TO TOGGLE)
          </div>
          <div className={styles.facilityGrid}>
            {EQUIPMENT.map((eq) => {
              const isOn = activeIds.includes(eq.id);
              return (
                <button
                  key={eq.id}
                  type="button"
                  aria-pressed={isOn}
                  className={`${styles.equipNode} ${isOn ? styles.equipNodeActive : ""}`}
                  onClick={() => toggle(eq.id)}
                >
                  <div className={styles.equipNodeTop}>
                    <span>{eq.name}</span>
                    <Power size={14} />
                  </div>
                  <small>
                    {isOn ? "ACTIVE" : "STANDBY"} · {eq.kw} kW (synthetic)
                  </small>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.exhibitControls}>
          <div className={styles.exhibitStats}>
            <div className={styles.exhibitStatCard}>
              <small>SYNTHETIC LOAD</small>
              <strong style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Zap size={16} /> {metrics.totalKw} kW
              </strong>
            </div>
            <div className={styles.exhibitStatCard}>
              <small>ACTIVE NODES</small>
              <strong>
                {metrics.activeCount} / {EQUIPMENT.length}
              </strong>
            </div>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 10,
              border: "1px solid var(--a-border)",
              background: "var(--a-bg)",
              fontSize: 13,
              lineHeight: 1.55,
              color: "var(--a-muted)",
            }}
          >
            <strong style={{ color: "var(--a-fg)", display: "block", marginBottom: 4 }}>
              Illustrative Scheduling Note
            </strong>
            {metrics.recommendation}
          </div>
        </div>
      </div>
    </div>
  );
}
