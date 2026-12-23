"use client";

import { useState } from "react";
import { Briefcase, Compass, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio-profile";
import styles from "@/app/design-preview/preview.module.css";

type Milestone = {
  id: string;
  period: string;
  kind: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  projects: string[];
  icon: typeof GraduationCap;
};

const MILESTONES: Milestone[] = [
  {
    id: "edu",
    period: PROFILE.education.period,
    kind: "EDUCATION",
    title: PROFILE.education.degree,
    subtitle: `${PROFILE.education.institution} · CGPA ${PROFILE.education.cgpa}`,
    description:
      "Building core foundations in artificial intelligence, data science, algorithms, and relational databases while applying coursework in software prototypes.",
    technologies: ["Python", "Java", "C", "SQL", "Scikit-learn", "TensorFlow"],
    projects: ["AI-Based Energy Optimization", "Sign Language to Text"],
    icon: GraduationCap,
  },
  {
    id: "internship",
    period: PROFILE.experience.period,
    kind: "CONFIRMED EXPERIENCE",
    title: PROFILE.experience.role,
    subtitle: PROFILE.experience.organization,
    description: PROFILE.experience.summary,
    technologies: ["Python", "Pandas", "Web Data Collection", "Automation"],
    projects: [],
    icon: Briefcase,
  },
  {
    id: "builds",
    period: "2025 – Present",
    kind: "APPLIED ENGINEERING",
    title: "Full-Stack & ML System Prototypes",
    subtitle: "End-to-End Application Development",
    description:
      "Connecting predictive models and explainable NLP pipelines with FastAPI backends, Next.js interfaces, PostgreSQL persistence, and Docker.",
    technologies: ["LightGBM", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield", "Life Lens"],
    icon: Compass,
  },
  {
    id: "exploring",
    period: "Currently Exploring",
    kind: "NEXT MILESTONE",
    title: "Generative AI, RAG & Agentic Workflows",
    subtitle: "Continued Technical Growth",
    description:
      "Studying retrieval-augmented generation, LangChain, LangGraph, model evaluation, and system design for reliable AI-assisted applications.",
    technologies: ["Generative AI", "LangChain", "LangGraph", "RAG", "AI agents", "Azure AI"],
    projects: [],
    icon: Sparkles,
  },
];

export default function AetherJourney() {
  const [activeId, setActiveId] = useState<string>("edu");
  const active = MILESTONES.find((m) => m.id === activeId) ?? MILESTONES[0];
  const ActiveIcon = active.icon;

  return (
    <>
      <div className={styles.aetherConduit} aria-hidden="true">
        <div className={styles.conduitLine} />
        <div className={styles.conduitNode} />
      </div>

      <section id="aether-journey" className={styles.archivesSection}>
        <div className={styles.archivesHeader}>
          <div>
            <span className={styles.aetherProtocolTag}>
              <span className={styles.aetherPulseDot} aria-hidden="true" />
              05 / ENGINEERING JOURNEY
            </span>
            <h2 className={styles.archivesTitle}>
              Verified{" "}
              <span className={styles.archivesTitleGradient}>Milestones &amp; Growth.</span>
            </h2>
          </div>
        </div>

        <div className={styles.journeyTimeline} role="tablist" aria-label="Engineering milestones">
          {MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`${styles.journeyStepBtn} ${selected ? styles.journeyStepBtnActive : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                <div className={styles.journeyStepHead}>
                  <span>0{idx + 1}</span>
                  <Icon size={16} />
                </div>
                <small>{item.period}</small>
                <strong>{item.title}</strong>
              </button>
            );
          })}
        </div>

        <article className={styles.journeyDetailCard} role="tabpanel" aria-live="polite">
          <div className={styles.journeyDetailHead}>
            <div className={styles.journeyIconBox}>
              <ActiveIcon size={20} />
            </div>
            <div>
              <span className={styles.techEyebrow}>
                {active.kind} · {active.period}
              </span>
              <h3>{active.title}</h3>
              <p className={styles.journeySubtitle}>{active.subtitle}</p>
            </div>
          </div>

          <p className={styles.journeyDesc}>{active.description}</p>

          <div className={styles.journeyTagsRow}>
            {active.technologies.map((t) => (
              <span key={t} className={styles.stageTechBadge}>
                {t}
              </span>
            ))}
          </div>

          {active.projects.length > 0 && (
            <div className={styles.journeyProjectLinks}>
              <span className={styles.techEyebrow}>CONNECTED EXHIBITS</span>
              <div className={styles.exhibitChipRow}>
                {active.projects.map((p) => (
                  <a key={p} href="#aether-projects" className={styles.exhibitChip}>
                    {p}
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>
    </>
  );
}
