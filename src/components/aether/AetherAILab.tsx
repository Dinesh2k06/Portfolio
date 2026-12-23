"use client";

import { useMemo, useState } from "react";
import { Bus, GitCommitHorizontal, Sliders, Sparkles, TrendingUp } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

type LabMode = "eta" | "classify" | "regression";

const SYNTHETIC_POINTS = [
  { x: 18, y: 24, group: 0 },
  { x: 26, y: 34, group: 0 },
  { x: 32, y: 20, group: 0 },
  { x: 40, y: 36, group: 0 },
  { x: 44, y: 28, group: 0 },
  { x: 58, y: 66, group: 1 },
  { x: 64, y: 74, group: 1 },
  { x: 72, y: 58, group: 1 },
  { x: 78, y: 80, group: 1 },
  { x: 84, y: 68, group: 1 },
  { x: 52, y: 46, group: 0 },
  { x: 49, y: 58, group: 1 },
];

const REGRESSION_BASE = [
  { x: 12, noise: -5 },
  { x: 22, noise: 6 },
  { x: 32, noise: -4 },
  { x: 44, noise: 8 },
  { x: 55, noise: -7 },
  { x: 66, noise: 5 },
  { x: 78, noise: -3 },
  { x: 88, noise: 6 },
];

export default function AetherAILab() {
  const [mode, setMode] = useState<LabMode>("eta");

  // Simulation A: ETA Prediction
  const [stops, setStops] = useState(5);
  const [traffic, setTraffic] = useState<"low" | "moderate" | "high">("moderate");
  const [bufferMin, setBufferMin] = useState(2);

  const etaResult = useMemo(() => {
    const perStop = traffic === "low" ? 2.1 : traffic === "moderate" ? 2.9 : 4.1;
    const baseline = stops * 2.1;
    const predicted = Math.round((stops * perStop + bufferMin) * 10) / 10;
    const delta = Math.round((predicted - baseline) * 10) / 10;
    const status =
      delta >= 6 ? "Delay Alert" : delta >= 2.5 ? "Minor Delay" : "On Schedule";
    return { predicted, delta, status };
  }, [stops, traffic, bufferMin]);

  // Simulation B: Classification Boundary
  const [thresholdX, setThresholdX] = useState(50);
  const [diagonal, setDiagonal] = useState(false);

  const classStats = useMemo(() => {
    let matched = 0;
    const evaluated = SYNTHETIC_POINTS.map((pt) => {
      const boundaryY = diagonal ? 100 - pt.x + (thresholdX - 50) : 50;
      const predictedGroup = diagonal
        ? pt.y > boundaryY
          ? 1
          : 0
        : pt.x >= thresholdX
          ? 1
          : 0;
      if (predictedGroup === pt.group) matched++;
      return { ...pt, predictedGroup };
    });
    return { evaluated, matched, errors: SYNTHETIC_POINTS.length - matched, total: SYNTHETIC_POINTS.length };
  }, [thresholdX, diagonal]);

  // Simulation C: Regression Analysis
  const [slope, setSlope] = useState(0.8);
  const [noiseScale, setNoiseScale] = useState(1);

  const regressionData = useMemo(() => {
    const pts = REGRESSION_BASE.map((p) => {
      const rawY = 16 + p.x * slope * 0.72 + p.noise * noiseScale;
      const y = Math.max(8, Math.min(92, rawY));
      return { x: p.x, y };
    });
    const n = pts.length;
    const sumX = pts.reduce((a, b) => a + b.x, 0);
    const sumY = pts.reduce((a, b) => a + b.y, 0);
    const sumXY = pts.reduce((a, b) => a + b.x * b.y, 0);
    const sumXX = pts.reduce((a, b) => a + b.x * b.x, 0);
    const fitSlope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX || 1);
    const fitIntercept = (sumY - fitSlope * sumX) / n;
    const yAt = (x: number) => Math.max(4, Math.min(96, fitIntercept + fitSlope * x));
    return {
      pts: pts.map((p) => ({ ...p, fitY: yAt(p.x) })),
      yStart: yAt(8),
      yEnd: yAt(92),
    };
  }, [slope, noiseScale]);

  return (
    <div className={styles.exhibitBox}>
      <div className={styles.exhibitBanner}>
        <div className={styles.exhibitChipRow} role="tablist" aria-label="AI Intelligence Lab simulations">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "eta"}
            className={`${styles.exhibitChip} ${mode === "eta" ? styles.exhibitChipActive : ""}`}
            onClick={() => setMode("eta")}
          >
            <Bus size={13} style={{ display: "inline", marginRight: 5 }} />
            ETA Prediction
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "classify"}
            className={`${styles.exhibitChip} ${mode === "classify" ? styles.exhibitChipActive : ""}`}
            onClick={() => setMode("classify")}
          >
            <GitCommitHorizontal size={13} style={{ display: "inline", marginRight: 5 }} />
            Classification Boundary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "regression"}
            className={`${styles.exhibitChip} ${mode === "regression" ? styles.exhibitChipActive : ""}`}
            onClick={() => setMode("regression")}
          >
            <TrendingUp size={13} style={{ display: "inline", marginRight: 5 }} />
            Regression Analysis
          </button>
        </div>

        <span className={styles.exhibitSimLabel}>
          <Sparkles size={12} /> EDUCATIONAL SIMULATION · SYNTHETIC DATA
        </span>
      </div>

      {mode === "eta" && (
        <div className={styles.exhibitGrid}>
          <div className={styles.exhibitControls}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>
                <span>Remaining stops</span>
                <strong style={{ color: "var(--a-fg)", fontFamily: "var(--mono)" }}>{stops} stops</strong>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={stops}
                aria-label="Remaining stops"
                className={styles.exhibitRange}
                onChange={(e) => setStops(Number(e.target.value))}
              />
            </div>

            <div>
              <div style={{ fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>Traffic condition</div>
              <div className={styles.exhibitChipRow}>
                {(["low", "moderate", "high"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={traffic === lvl}
                    className={`${styles.exhibitChip} ${traffic === lvl ? styles.exhibitChipActive : ""}`}
                    onClick={() => setTraffic(lvl)}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>
                <span>Weather / route buffer</span>
                <strong style={{ color: "var(--a-fg)", fontFamily: "var(--mono)" }}>+{bufferMin} min</strong>
              </div>
              <input
                type="range"
                min={0}
                max={6}
                value={bufferMin}
                aria-label="Weather or route buffer"
                className={styles.exhibitRange}
                onChange={(e) => setBufferMin(Number(e.target.value))}
              />
            </div>
          </div>

          <div className={styles.exhibitVisual}>
            <div className={styles.exhibitStats}>
              <div className={styles.exhibitStatCard}>
                <small>ILLUSTRATIVE ETA</small>
                <strong>{etaResult.predicted} min</strong>
              </div>
              <div className={styles.exhibitStatCard}>
                <small>STATUS (+{etaResult.delta} MIN)</small>
                <strong>{etaResult.status}</strong>
              </div>
            </div>
            <div className={styles.etaBarTrack} aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={i < stops ? styles.etaBarActive : styles.etaBarIdle}
                />
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--a-muted)" }}>
              Educational transit formula illustrating how stop count, traffic multiplier, and route buffers shift delay alerts.
            </p>
          </div>
        </div>
      )}

      {mode === "classify" && (
        <div className={styles.exhibitGrid}>
          <div className={styles.exhibitControls}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>
                <span>Decision threshold</span>
                <strong style={{ color: "var(--a-fg)", fontFamily: "var(--mono)" }}>{thresholdX}%</strong>
              </div>
              <input
                type="range"
                min={20}
                max={80}
                value={thresholdX}
                aria-label="Decision threshold"
                className={styles.exhibitRange}
                onChange={(e) => setThresholdX(Number(e.target.value))}
              />
            </div>

            <div className={styles.exhibitChipRow}>
              <button
                type="button"
                aria-pressed={!diagonal}
                className={`${styles.exhibitChip} ${!diagonal ? styles.exhibitChipActive : ""}`}
                onClick={() => setDiagonal(false)}
              >
                Vertical Boundary
              </button>
              <button
                type="button"
                aria-pressed={diagonal}
                className={`${styles.exhibitChip} ${diagonal ? styles.exhibitChipActive : ""}`}
                onClick={() => setDiagonal(true)}
              >
                Diagonal Boundary
              </button>
            </div>

            <div className={styles.exhibitStats}>
              <div className={styles.exhibitStatCard}>
                <small>ALIGNED POINTS</small>
                <strong>{classStats.matched} / {classStats.total}</strong>
              </div>
              <div className={styles.exhibitStatCard}>
                <small>MISCLASSIFIED</small>
                <strong>{classStats.errors}</strong>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: "var(--a-muted)" }}>
              <Sliders size={12} style={{ display: "inline", marginRight: 5 }} />
              Highlighted rings indicate synthetic points falling on the wrong side of the current decision boundary.
            </p>
          </div>

          <div className={styles.exhibitVisual}>
            <svg viewBox="0 0 100 100" className={styles.aetherPlotSvg} role="img" aria-label="Synthetic classification boundary plot">
              <line x1="10" y1="90" x2="95" y2="90" stroke="var(--a-border-strong)" strokeWidth="0.7" />
              <line x1="10" y1="90" x2="10" y2="5" stroke="var(--a-border-strong)" strokeWidth="0.7" />
              {diagonal ? (
                <line
                  x1="10"
                  y1={Math.max(5, Math.min(95, 100 - (90 - (thresholdX - 50))))}
                  x2="95"
                  y2={Math.max(5, Math.min(95, 100 - (5 - (thresholdX - 50))))}
                  stroke="var(--a-accent)"
                  strokeWidth="1.4"
                  strokeDasharray="2.5 2"
                />
              ) : (
                <line
                  x1={thresholdX}
                  y1="8"
                  x2={thresholdX}
                  y2="90"
                  stroke="var(--a-accent)"
                  strokeWidth="1.4"
                  strokeDasharray="2.5 2"
                />
              )}
              {classStats.evaluated.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.x}
                  cy={100 - pt.y}
                  r="2.9"
                  fill={pt.group === 0 ? "var(--a-accent)" : "var(--a-accent-2)"}
                  stroke={pt.predictedGroup === pt.group ? "none" : "var(--a-fg)"}
                  strokeWidth="1.1"
                />
              ))}
            </svg>
          </div>
        </div>
      )}

      {mode === "regression" && (
        <div className={styles.exhibitGrid}>
          <div className={styles.exhibitControls}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>
                <span>Underlying slope</span>
                <strong style={{ color: "var(--a-fg)", fontFamily: "var(--mono)" }}>{slope.toFixed(1)}x</strong>
              </div>
              <input
                type="range"
                min={0.2}
                max={1.6}
                step={0.1}
                value={slope}
                aria-label="Underlying slope"
                className={styles.exhibitRange}
                onChange={(e) => setSlope(Number(e.target.value))}
              />
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--a-muted)", marginBottom: 6 }}>
                <span>Synthetic scatter noise</span>
                <strong style={{ color: "var(--a-fg)", fontFamily: "var(--mono)" }}>{noiseScale.toFixed(1)}x</strong>
              </div>
              <input
                type="range"
                min={0}
                max={2.4}
                step={0.2}
                value={noiseScale}
                aria-label="Synthetic scatter noise"
                className={styles.exhibitRange}
                onChange={(e) => setNoiseScale(Number(e.target.value))}
              />
            </div>

            <p style={{ margin: 0, fontSize: 12.5, color: "var(--a-muted)", lineHeight: 1.55 }}>
              Vertical residual segments show the prediction difference between each synthetic point and the fitted ordinary-least-squares line.
            </p>
          </div>

          <div className={styles.exhibitVisual}>
            <svg viewBox="0 0 100 100" className={styles.aetherPlotSvg} role="img" aria-label="Synthetic linear regression plot">
              <line x1="10" y1="90" x2="95" y2="90" stroke="var(--a-border-strong)" strokeWidth="0.7" />
              <line x1="10" y1="90" x2="10" y2="5" stroke="var(--a-border-strong)" strokeWidth="0.7" />
              {regressionData.pts.map((pt, idx) => (
                <line
                  key={`res-${idx}`}
                  x1={pt.x}
                  y1={100 - pt.y}
                  x2={pt.x}
                  y2={100 - pt.fitY}
                  stroke="var(--a-accent-2)"
                  strokeWidth="0.8"
                  strokeDasharray="1.5 1.5"
                />
              ))}
              <line
                x1="8"
                y1={100 - regressionData.yStart}
                x2="92"
                y2={100 - regressionData.yEnd}
                stroke="var(--a-accent)"
                strokeWidth="1.6"
              />
              {regressionData.pts.map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={100 - pt.y} r="2.7" fill="var(--a-accent)" />
              ))}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
