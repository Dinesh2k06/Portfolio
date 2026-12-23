"use client";

import type { Project } from "@/components/project-data";
import styles from "@/app/design-preview/preview.module.css";

type ProjectSelectorProps = {
  projects: Project[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export default function ProjectSelector({
  projects,
  selectedId,
  onSelect,
}: ProjectSelectorProps) {
  return (
    <div className={styles.projectRail} role="tablist" aria-label="Select engineering project">
      {projects.map((project, idx) => {
        const active = project.id === selectedId;
        const num = String(idx + 1).padStart(2, "0");
        return (
          <button
            key={project.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`${styles.railItem} ${active ? styles.railItemActive : ""}`}
            onClick={() => onSelect(project.id)}
          >
            <div className={styles.railMeta}>
              <span className={styles.railNum}>{num}</span>
              <span className={styles.railStatus}>{project.status}</span>
            </div>
            <span className={styles.railTitle}>{project.title}</span>
            <span className={styles.railCategory}>{project.category}</span>
          </button>
        );
      })}
    </div>
  );
}
