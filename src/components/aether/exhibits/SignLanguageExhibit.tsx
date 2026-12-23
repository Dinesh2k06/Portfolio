"use client";

import { useState } from "react";
import { Camera, Cpu, Layers, ScanLine, Sparkles, Type } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

const PIPELINE = [
  {
    id: "input",
    label: "Input",
    icon: Camera,
    detail: "OpenCV captures video frames from a standard camera feed and isolates the hand region.",
  },
  {
    id: "preprocess",
    label: "Preprocessing",
    icon: ScanLine,
    detail: "Frames are resized, normalized into NumPy arrays, and prepared for model input.",
  },
  {
    id: "features",
    label: "Features",
    icon: Layers,
    detail: "Convolutional layers extract spatial hand-shape and contour representations.",
  },
  {
    id: "recognize",
    label: "Recognition",
    icon: Cpu,
    detail: "TensorFlow / Keras classifier scores gesture classes across the trained vocabulary.",
  },
  {
    id: "output",
    label: "Text Output",
    icon: Type,
    detail: "The top predicted gesture label is mapped and displayed as readable text.",
  },
];

export default function SignLanguageExhibit() {
  const [stageIdx, setStageIdx] = useState(0);
  const current = PIPELINE[stageIdx] ?? PIPELINE[0];

  return (
    <div className={styles.exhibitBox}>
      <div className={styles.exhibitBanner}>
        <span className={styles.exhibitSimLabel}>
          <Sparkles size={12} /> EDUCATIONAL PIPELINE · NO LIVE CAMERA MODEL CONNECTED
        </span>
        <span>Computer Vision Architecture</span>
      </div>

      <div className={styles.signPipeline} role="tablist" aria-label="Sign language recognition pipeline">
        {PIPELINE.map((stage, idx) => {
          const Icon = stage.icon;
          const active = idx === stageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${styles.signStageBtn} ${active ? styles.signStageBtnActive : ""}`}
              onClick={() => setStageIdx(idx)}
            >
              <Icon size={16} />
              <span>{stage.label}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.exhibitVisual}>
        <div style={{ font: "700 11px var(--mono)", color: "var(--a-muted)" }}>
          STAGE 0{stageIdx + 1} · {current.label.toUpperCase()}
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: "var(--a-fg)" }}>
          {current.detail}
        </p>
      </div>
    </div>
  );
}
