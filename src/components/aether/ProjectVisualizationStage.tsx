"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Code } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/components/project-data";
import type { AetherThemeMode } from "@/data/aether-config";
import ArchitectureExplorer from "./ArchitectureExplorer";
import styles from "@/app/design-preview/preview.module.css";

const ARTWORK_SLUG: Record<string, string> = {
  bus: "bus",
  job: "jobshield",
  energy: "energy",
  life: "life-lens",
  sign: "sign-language",
};

const BusTransitExhibit = dynamic(() => import("./exhibits/BusTransitExhibit"), { ssr: false });
const JobShieldExhibit = dynamic(() => import("./exhibits/JobShieldExhibit"), { ssr: false });
const EnergyOptimizationExhibit = dynamic(
  () => import("./exhibits/EnergyOptimizationExhibit"),
  { ssr: false }
);
const LifeLensExhibit = dynamic(() => import("./exhibits/LifeLensExhibit"), { ssr: false });
const SignLanguageExhibit = dynamic(() => import("./exhibits/SignLanguageExhibit"), {
  ssr: false,
});

type StageTab = "overview" | "demo" | "architecture";

function renderExhibit(id: string) {
  switch (id) {
    case "bus":
      return <BusTransitExhibit />;
    case "job":
      return <JobShieldExhibit />;
    case "energy":
      return <EnergyOptimizationExhibit />;
    case "life":
      return <LifeLensExhibit />;
    default:
      return <SignLanguageExhibit />;
  }
}

export default function ProjectVisualizationStage({
  project,
  index,
  armorMode,
}: {
  project: Project;
  index: number;
  armorMode: AetherThemeMode;
}) {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState<StageTab>("overview");
  const [expanded, setExpanded] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const slug = ARTWORK_SLUG[project.id] ?? project.id;

  const onImageMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !frameRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    frameRef.current.style.setProperty("--ox", `${(nx * -8).toFixed(1)}px`);
    frameRef.current.style.setProperty("--oy", `${(ny * -6).toFixed(1)}px`);
  };

  const onImageLeave = () => {
    frameRef.current?.style.setProperty("--ox", "0px");
    frameRef.current?.style.setProperty("--oy", "0px");
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        className={styles.stagePanel}
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.stageTop}>
          <div>
            <span
              style={{
                font: "700 11px var(--mono)",
                letterSpacing: "0.1em",
                color: "var(--a-muted)",
              }}
            >
              EXHIBIT {String(index + 1).padStart(2, "0")} · {project.category.toUpperCase()}
            </span>
            <h3 className={styles.stageHeading}>{project.title}</h3>
            <p className={styles.stageDesc}>{project.description}</p>
          </div>
          <span className={styles.railStatus}>{project.status}</span>
        </div>

        <div className={styles.stageModeRow}>
          <div className={styles.exhibitChipRow} role="tablist" aria-label="Project view mode">
            {(
              [
                ["overview", "Overview"],
                ["demo", "Interactive Demo"],
                ["architecture", "Architecture"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={`${styles.exhibitChip} ${tab === key ? styles.exhibitChipActive : ""}`}
                onClick={() => setTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className={styles.stageTechRow} aria-label="Technologies used">
            {project.tech.map((t) => (
              <span key={t} className={styles.stageTechBadge}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {tab === "overview" && (
          <div
            ref={frameRef}
            className={styles.conceptStageFrame}
            onPointerMove={onImageMove}
            onPointerLeave={onImageLeave}
          >
            <span className={styles.conceptBadge}>CONCEPT ILLUSTRATION · 16:9</span>
            <div className={styles.conceptParallax}>
              <div
                className={styles.conceptLayer}
                style={{ opacity: armorMode === "superior" ? 1 : 0 }}
                aria-hidden={armorMode !== "superior"}
              >
                <Image
                  src={`/aether/projects/superior/${slug}.svg`}
                  alt={`Superior Mode concept illustration of ${project.title}`}
                  width={1280}
                  height={720}
                  className={styles.conceptImg}
                  unoptimized
                />
              </div>
              <div
                className={styles.conceptLayer}
                style={{ opacity: armorMode === "classic" ? 1 : 0 }}
                aria-hidden={armorMode !== "classic"}
              >
                <Image
                  src={`/aether/projects/classic/${slug}.svg`}
                  alt={`Classic Mode concept illustration of ${project.title}`}
                  width={1280}
                  height={720}
                  className={styles.conceptImg}
                  unoptimized
                />
              </div>
            </div>
            <div className={styles.conceptCaption}>
              <span>{project.shortTitle}</span>
              <button
                type="button"
                className={styles.conceptSwitchBtn}
                onClick={() => setTab("demo")}
              >
                Launch Interactive Demo →
              </button>
            </div>
          </div>
        )}

        {tab === "demo" && renderExhibit(project.id)}

        {tab === "architecture" && <ArchitectureExplorer project={project} />}

        <div className={styles.caseStudyActions}>
          <button
            type="button"
            className={styles.caseStudyToggle}
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            <span>{expanded ? "Hide Technical Case Study" : "Expand Technical Case Study"}</span>
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          {project.source && (
            <a
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.aetherBtnSecondary}
              style={{ minHeight: 40, padding: "0 14px", fontSize: 12 }}
            >
              <Code size={15} /> Repository <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        {expanded && (
          <div className={styles.caseStudyPanel}>
            <div className={styles.caseBlock}>
              <h4>Problem Statement</h4>
              <p>{project.problem}</p>
            </div>
            <div className={styles.caseBlock}>
              <h4>Solution &amp; Technical Approach</h4>
              <p>{project.approach}</p>
            </div>
            <div className={styles.caseBlock}>
              <h4>System Architecture</h4>
              <p>{project.architecture}</p>
            </div>
            <div className={styles.caseBlock}>
              <h4>Technical Challenges</h4>
              <p>{project.challenges}</p>
            </div>
            <div className={styles.caseBlock} style={{ gridColumn: "1 / -1" }}>
              <h4>Current Progress &amp; Next Steps</h4>
              <p>
                <strong>Status:</strong> {project.status}. {project.next}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
