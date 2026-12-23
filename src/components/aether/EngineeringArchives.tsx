"use client";

import { useState } from "react";
import { projects } from "@/components/project-data";
import type { AetherThemeMode } from "@/data/aether-config";
import ProjectSelector from "./ProjectSelector";
import ProjectVisualizationStage from "./ProjectVisualizationStage";
import styles from "@/app/design-preview/preview.module.css";

export default function EngineeringArchives({
  armorMode,
  selectedId: controlledId,
  onSelectProject,
}: {
  armorMode: AetherThemeMode;
  selectedId?: string;
  onSelectProject?: (id: string) => void;
}) {
  const [internalId, setInternalId] = useState<string>(projects[0].id);
  const selectedId = controlledId ?? internalId;
  const handleSelect = onSelectProject ?? setInternalId;
  const selectedIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === selectedId)
  );
  const selectedProject = projects[selectedIndex] ?? projects[0];

  return (
    <>
      <div className={styles.aetherConduit} aria-hidden="true">
        <div className={styles.conduitLine} />
        <div className={styles.conduitNode} />
      </div>

      <section id="aether-projects" className={styles.archivesSection}>
        <div className={styles.archivesHeader}>
          <div>
            <span className={styles.aetherProtocolTag}>
              <span className={styles.aetherPulseDot} aria-hidden="true" />
              02 / ENGINEERING ARCHIVES
            </span>
            <h2 className={styles.archivesTitle}>
              Interactive{" "}
              <span className={styles.archivesTitleGradient}>System Exhibits.</span>
            </h2>
            <p className={styles.archivesLead}>
              Select a project from the archive rail to inspect its simulated demonstration,
              clickable system architecture, and technical case study.
            </p>
          </div>
        </div>

        <div className={styles.archivesLayout}>
          <ProjectSelector
            projects={projects}
            selectedId={selectedProject.id}
            onSelect={handleSelect}
          />
          <ProjectVisualizationStage
            project={selectedProject}
            index={selectedIndex}
            armorMode={armorMode}
          />
        </div>
      </section>
    </>
  );
}
