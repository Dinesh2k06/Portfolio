"use client";

import { useState } from "react";
import type { Project } from "@/components/project-data";
import styles from "@/app/design-preview/preview.module.css";

const STAGE_ROLES = ["INPUT", "PROCESSING", "CORE / STORAGE", "OUTPUT"] as const;

export default function ArchitectureExplorer({ project }: { project: Project }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = project.steps[activeIdx] ?? project.steps[0];

  return (
    <div className={styles.archWrap}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
        }}
      >
        <span style={{ font: "700 11px var(--mono)", color: "var(--a-muted)", letterSpacing: "0.08em" }}>
          INTERACTIVE SYSTEM ARCHITECTURE (SELECT STAGE)
        </span>
        <span style={{ font: "600 10.5px var(--mono)", color: "var(--a-muted)" }}>
          {project.tech.slice(0, 3).join(" · ")}
        </span>
      </div>

      <div className={styles.archNodes} role="tablist" aria-label="Architecture workflow stages">
        {project.steps.map((step, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={step.label}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.archNodeBtn} ${active ? styles.archNodeBtnActive : ""}`}
              onClick={() => setActiveIdx(idx)}
            >
              <small>
                0{idx + 1} · {STAGE_ROLES[idx] ?? "STAGE"}
              </small>
              <strong>{step.label}</strong>
            </button>
          );
        })}
      </div>

      {current && (
        <div className={styles.archDetail} role="status" aria-live="polite">
          <strong>
            {current.label} ({STAGE_ROLES[activeIdx] ?? "Stage"}):
          </strong>{" "}
          {current.detail}
        </div>
      )}
    </div>
  );
}
