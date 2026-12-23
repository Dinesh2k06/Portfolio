"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Code } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/components/project-data";
import ArchitectureExplorer from "./ArchitectureExplorer";
import styles from "@/app/design-preview/preview.module.css";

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
}: {
  project: Project;
  index: number;
}) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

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

        <div className={styles.stageTechRow} aria-label="Technologies used">
          {project.tech.map((t) => (
            <span key={t} className={styles.stageTechBadge}>
              {t}
            </span>
          ))}
        </div>

        {renderExhibit(project.id)}

        <ArchitectureExplorer project={project} />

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
