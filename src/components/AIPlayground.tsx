"use client";

import { useMemo, useState } from "react";
import { Bus, GitCommitHorizontal, Sliders, Sparkles, TrendingUp } from "lucide-react";

type PlaygroundMode = "eta" | "classify" | "regression";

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

export default function AIPlayground() {
  const [mode, setMode] = useState<PlaygroundMode>("eta");

  // Mode 1: Synthetic Bus ETA Simulator
  const [stops, setStops] = useState(5);
  const [traffic, setTraffic] = useState<"low" | "moderate" | "high">("moderate");
  const [weatherMin, setWeatherMin] = useState(2);

  const etaResult = useMemo(() => {
    const perStop = traffic === "low" ? 2.1 : traffic === "moderate" ? 2.9 : 4.1;
    const baseline = stops * 2.1;
    const predicted = Math.round((stops * perStop + weatherMin) * 10) / 10;
    const delta = Math.round((predicted - baseline) * 10) / 10;
    const status =
      delta >= 6 ? "Delay alert" : delta >= 2.5 ? "Minor delay" : "On schedule";
    return { predicted, delta, status };
  }, [stops, traffic, weatherMin]);

  // Mode 2: Synthetic 2D Classification Boundary
  const [thresholdX, setThresholdX] = useState(50);
  const [diagonalBoundary, setDiagonalBoundary] = useState(false);

  const classStats = useMemo(() => {
    let matched = 0;
    const evaluated = SYNTHETIC_POINTS.map((pt) => {
      const boundaryY = diagonalBoundary ? 100 - pt.x + (thresholdX - 50) : 50;
      const predictedGroup = diagonalBoundary
        ? pt.y > boundaryY
          ? 1
          : 0
        : pt.x >= thresholdX
          ? 1
          : 0;
      if (predictedGroup === pt.group) matched++;
      return { ...pt, predictedGroup };
    });
    return { evaluated, matched, total: SYNTHETIC_POINTS.length };
  }, [thresholdX, diagonalBoundary]);

  // Mode 3: Synthetic Regression Trend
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
    return {
      pts,
      yStart: Math.max(4, Math.min(96, fitIntercept + fitSlope * 8)),
      yEnd: Math.max(4, Math.min(96, fitIntercept + fitSlope * 92)),
    };
  }, [slope, noiseScale]);

  return (
    <div className="surface playground-shell">
      <div className="playground-top">
        <div className="playground-tabs" role="tablist" aria-label="AI playground demonstrations">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "eta"}
            className={mode === "eta" ? "playground-tab active" : "playground-tab"}
            onClick={() => setMode("eta")}
          >
            <Bus size={15} />
            <span>Bus ETA Simulator</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "classify"}
            className={mode === "classify" ? "playground-tab active" : "playground-tab"}
            onClick={() => setMode("classify")}
          >
            <GitCommitHorizontal size={15} />
            <span>Classification Boundary</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "regression"}
            className={mode === "regression" ? "playground-tab active" : "playground-tab"}
            onClick={() => setMode("regression")}
          >
            <TrendingUp size={15} />
            <span>Regression Trend</span>
          </button>
        </div>
        <span className="playground-badge">
          <Sparkles size={13} /> Educational Simulation · Synthetic Data
        </span>
      </div>

      {mode === "eta" && (
        <div className="playground-grid">
          <div className="playground-controls">
            <div className="control-group">
              <label htmlFor="eta-stops">
                <span>Stops remaining</span>
                <strong>{stops} stops</strong>
              </label>
              <input
                id="eta-stops"
                type="range"
                min={1}
                max={12}
                value={stops}
                onChange={(e) => setStops(Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <span>Simulated traffic condition</span>
              <div className="segment-row">
                {(["low", "moderate", "high"] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    aria-pressed={traffic === level}
                    className={traffic === level ? "segment-btn active" : "segment-btn"}
                    onClick={() => setTraffic(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-group">
              <label htmlFor="eta-weather">
                <span>Weather / route buffer</span>
                <strong>+{weatherMin} min</strong>
              </label>
              <input
                id="eta-weather"
                type="range"
                min={0}
                max={6}
                step={1}
                value={weatherMin}
                onChange={(e) => setWeatherMin(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="playground-visual eta-visual">
            <div className="eta-readout">
              <div>
                <span className="eyebrow">ILLUSTRATIVE ETA</span>
                <strong className="gradient-text">{etaResult.predicted} min</strong>
              </div>
              <div>
                <span className="eyebrow">VARIANCE VS BASELINE</span>
                <strong>+{etaResult.delta} min</strong>
              </div>
              <div>
                <span className="eyebrow">ALERT STATUS</span>
                <span
                  className={`eta-pill ${
                    etaResult.status === "Delay alert"
                      ? "alert"
                      : etaResult.status === "Minor delay"
                        ? "warn"
                        : "ok"
                  }`}
                >
                  {etaResult.status}
                </span>
              </div>
            </div>

            <div className="eta-route-track" aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => {
                const active = i < stops;
                return (
                  <span
                    key={i}
                    className={active ? "eta-stop active" : "eta-stop"}
                    title={`Stop ${i + 1}`}
                  />
                );
              })}
            </div>
            <p className="playground-note">
              Fictional bus route formula demonstrating how stop count, traffic multiplier, and
              route buffers affect parent delay-alert thresholds.
            </p>
          </div>
        </div>
      )}

      {mode === "classify" && (
        <div className="playground-grid">
          <div className="playground-controls">
            <div className="control-group">
              <label htmlFor="classify-threshold">
                <span>Decision threshold</span>
                <strong>{thresholdX}%</strong>
              </label>
              <input
                id="classify-threshold"
                type="range"
                min={20}
                max={80}
                value={thresholdX}
                onChange={(e) => setThresholdX(Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <span>Boundary orientation</span>
              <div className="segment-row">
                <button
                  type="button"
                  aria-pressed={!diagonalBoundary}
                  className={!diagonalBoundary ? "segment-btn active" : "segment-btn"}
                  onClick={() => setDiagonalBoundary(false)}
                >
                  Vertical split
                </button>
                <button
                  type="button"
                  aria-pressed={diagonalBoundary}
                  className={diagonalBoundary ? "segment-btn active" : "segment-btn"}
                  onClick={() => setDiagonalBoundary(true)}
                >
                  Diagonal split
                </button>
              </div>
            </div>

            <div className="control-summary">
              <Sliders size={15} />
              <span>
                Synthetic points aligned with boundary:{" "}
                <strong>
                  {classStats.matched} / {classStats.total}
                </strong>
              </span>
            </div>
          </div>

          <div className="playground-visual">
            <svg
              viewBox="0 0 100 100"
              className="playground-plot"
              role="img"
              aria-label="Synthetic 2D classification boundary visualization"
            >
              <line x1="10" y1="90" x2="95" y2="90" className="plot-axis" />
              <line x1="10" y1="90" x2="10" y2="5" className="plot-axis" />
              {diagonalBoundary ? (
                <line
                  x1="10"
                  y1={Math.max(5, Math.min(95, 100 - (90 - (thresholdX - 50))))}
                  x2="95"
                  y2={Math.max(5, Math.min(95, 100 - (5 - (thresholdX - 50))))}
                  className="plot-boundary"
                />
              ) : (
                <line
                  x1={thresholdX}
                  y1="8"
                  x2={thresholdX}
                  y2="90"
                  className="plot-boundary"
                />
              )}
              {classStats.evaluated.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.x}
                  cy={100 - pt.y}
                  r="2.8"
                  className={pt.group === 0 ? "plot-pt-a" : "plot-pt-b"}
                  stroke={pt.predictedGroup === pt.group ? "none" : "#F8FAFC"}
                  strokeWidth="1"
                />
              ))}
            </svg>
            <p className="playground-note">
              White rings highlight synthetic points falling on the opposite side of the adjustable
              decision boundary.
            </p>
          </div>
        </div>
      )}

      {mode === "regression" && (
        <div className="playground-grid">
          <div className="playground-controls">
            <div className="control-group">
              <label htmlFor="reg-slope">
                <span>Underlying trend slope</span>
                <strong>{slope.toFixed(1)}x</strong>
              </label>
              <input
                id="reg-slope"
                type="range"
                min={0.2}
                max={1.6}
                step={0.1}
                value={slope}
                onChange={(e) => setSlope(Number(e.target.value))}
              />
            </div>

            <div className="control-group">
              <label htmlFor="reg-noise">
                <span>Synthetic scatter noise</span>
                <strong>{noiseScale.toFixed(1)}x</strong>
              </label>
              <input
                id="reg-noise"
                type="range"
                min={0}
                max={2.4}
                step={0.2}
                value={noiseScale}
                onChange={(e) => setNoiseScale(Number(e.target.value))}
              />
            </div>

            <p className="playground-note">
              The fitted line recalculates via ordinary least squares over the synthetic points as
              you adjust slope and noise.
            </p>
          </div>

          <div className="playground-visual">
            <svg
              viewBox="0 0 100 100"
              className="playground-plot"
              role="img"
              aria-label="Synthetic linear regression visualization"
            >
              <line x1="10" y1="90" x2="95" y2="90" className="plot-axis" />
              <line x1="10" y1="90" x2="10" y2="5" className="plot-axis" />
              <line
                x1="8"
                y1={100 - regressionData.yStart}
                x2="92"
                y2={100 - regressionData.yEnd}
                className="plot-regression"
              />
              {regressionData.pts.map((pt, idx) => (
                <circle key={idx} cx={pt.x} cy={100 - pt.y} r="2.6" className="plot-pt-a" />
              ))}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
