"use client";

import { useMemo, useState } from "react";
import { Bus, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import styles from "@/app/design-preview/preview.module.css";

const STOPS = [
  { id: 1, label: "Stop 01", x: 14, y: 74 },
  { id: 2, label: "Stop 02", x: 34, y: 50 },
  { id: 3, label: "Stop 03", x: 56, y: 60 },
  { id: 4, label: "Stop 04", x: 76, y: 32 },
  { id: 5, label: "School", x: 90, y: 20 },
];

export default function BusTransitExhibit() {
  const reduced = useReducedMotion();
  const [stopsRemaining, setStopsRemaining] = useState(4);
  const [traffic, setTraffic] = useState<"low" | "moderate" | "high">("moderate");

  const sim = useMemo(() => {
    const perStop = traffic === "low" ? 2.1 : traffic === "moderate" ? 2.9 : 4.2;
    const eta = Math.round(stopsRemaining * perStop * 10) / 10;
    const delta = Math.round((eta - stopsRemaining * 2.1) * 10) / 10;
    const status =
      delta >= 5 ? "Delay Alert" : delta >= 2 ? "Minor Delay" : "On Schedule";
    const activeIndex = Math.max(0, Math.min(STOPS.length - 1, STOPS.length - 1 - stopsRemaining));
    return { eta, delta, status, activeStop: STOPS[activeIndex] };
  }, [stopsRemaining, traffic]);

  return (
    <div className={styles.exhibitBox}>
      <div className={styles.exhibitBanner}>
        <span className={styles.exhibitSimLabel}>
          <Sparkles size={12} /> SIMULATED GPS &amp; ETA · NOT LIVE TRACKING
        </span>
        <span>Synthetic Route Network</span>
      </div>

      <div className={styles.exhibitGrid}>
        <div className={styles.exhibitVisual}>
          <svg
            viewBox="0 0 100 90"
            className={styles.exhibitSvg}
            role="img"
            aria-label="Simulated bus route network"
          >
            <polyline
              points="14,74 34,50 56,60 76,32 90,20"
              fill="none"
              stroke="var(--a-border-strong)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="14,74 34,50 56,60 76,32 90,20"
              fill="none"
              stroke="var(--a-accent)"
              strokeWidth="1.4"
              strokeDasharray={reduced ? undefined : "3 3"}
              strokeLinecap="round"
            />
            {STOPS.map((stop, idx) => (
              <g key={stop.id}>
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={idx === STOPS.length - 1 ? 3.4 : 2.5}
                  fill="var(--a-bg)"
                  stroke="var(--a-accent)"
                  strokeWidth="1.4"
                />
                <text
                  x={stop.x}
                  y={stop.y + 8}
                  textAnchor="middle"
                  fill="var(--a-muted)"
                  fontSize="4.2"
                  fontFamily="var(--mono)"
                >
                  {stop.label}
                </text>
              </g>
            ))}
            <g
              style={{
                transform: `translate(${sim.activeStop.x - 4}px, ${sim.activeStop.y - 4}px)`,
                transition: reduced ? "none" : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <rect
                width="8"
                height="8"
                rx="2.5"
                fill="var(--a-accent)"
              />
            </g>
          </svg>
        </div>

        <div className={styles.exhibitControls}>
          <div className={styles.exhibitStats}>
            <div className={styles.exhibitStatCard}>
              <small>ESTIMATED ETA</small>
              <strong>{sim.eta} min</strong>
            </div>
            <div className={styles.exhibitStatCard}>
              <small>DELAY STATUS</small>
              <strong>{sim.status}</strong>
            </div>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: "var(--a-muted)",
                marginBottom: 6,
              }}
            >
              <span>Stops remaining</span>
              <strong style={{ color: "var(--a-fg)", fontFamily: "var(--mono)" }}>
                {stopsRemaining}
              </strong>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              value={stopsRemaining}
              aria-label="Stops remaining"
              className={styles.exhibitRange}
              onChange={(e) => setStopsRemaining(Number(e.target.value))}
            />
          </div>

          <div>
            <div style={{ fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>
              Simulated traffic condition
            </div>
            <div className={styles.exhibitChipRow}>
              {(["low", "moderate", "high"] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  aria-pressed={traffic === level}
                  className={`${styles.exhibitChip} ${
                    traffic === level ? styles.exhibitChipActive : ""
                  }`}
                  onClick={() => setTraffic(level)}
                >
                  <Bus size={12} style={{ display: "inline", marginRight: 5 }} />
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
