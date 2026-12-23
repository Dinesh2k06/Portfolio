"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

const ECOSYSTEM_STAGES = [
  {
    id: "ui",
    label: "User Interface",
    tech: "Next.js · React · TypeScript",
    role: "Renders the parent-facing transit portal, route map, and stop-level ETA updates.",
  },
  {
    id: "api",
    label: "API",
    tech: "FastAPI REST Endpoints",
    role: "Validates incoming route/stop requests and routes them to prediction logic.",
  },
  {
    id: "logic",
    label: "Application Logic",
    tech: "Python Service Layer",
    role: "Computes stop sequences, delay thresholds, and handles simulated GPS intervals.",
  },
  {
    id: "ml",
    label: "ML Inference",
    tech: "LightGBM",
    role: "Estimates remaining travel time to upcoming stops from simulated trip features.",
  },
  {
    id: "db",
    label: "Database",
    tech: "PostgreSQL",
    role: "Persists structured route, stop, and synthetic trip state records.",
  },
  {
    id: "bg",
    label: "Background Processing",
    tech: "Simulated Telemetry Loop",
    role: "Updates synthetic vehicle coordinates and refreshes delay flags periodically.",
  },
  {
    id: "deploy",
    label: "Deployment",
    tech: "Docker",
    role: "Packages API and database services into reproducible local development containers.",
  },
] as const;

export default function EcosystemExplorer() {
  const [activeId, setActiveId] = useState<string>("ui");
  const current = ECOSYSTEM_STAGES.find((s) => s.id === activeId) ?? ECOSYSTEM_STAGES[0];

  return (
    <div className={styles.ecosystemCard}>
      <div className={styles.techCoreHead}>
        <div>
          <span className={styles.techEyebrow}>FULL-STACK COMMUNICATION PIPELINE</span>
          <h3>Engineering Ecosystem Explorer</h3>
        </div>
        <span className={styles.railStatus}>Illustrative Stack: Bus Arrival &amp; Delay Prediction</span>
      </div>

      <div className={styles.ecosystemFlow} role="tablist" aria-label="Full-stack pipeline stages">
        {ECOSYSTEM_STAGES.map((stage, idx) => {
          const active = stage.id === activeId;
          return (
            <div key={stage.id} className={styles.ecosystemStep}>
              <button
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.ecosystemNode} ${active ? styles.ecosystemNodeActive : ""}`}
                onClick={() => setActiveId(stage.id)}
              >
                <small>0{idx + 1}</small>
                <strong>{stage.label}</strong>
              </button>
              {idx < ECOSYSTEM_STAGES.length - 1 && (
                <ArrowRight size={14} className={styles.ecosystemArrow} aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.archDetail} role="status" aria-live="polite">
        <strong>
          {current.label} ({current.tech}):
        </strong>{" "}
        {current.role}
      </div>
    </div>
  );
}
