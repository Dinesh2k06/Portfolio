"use client";

import { useState } from "react";
import { Briefcase, Compass, GraduationCap, Sparkles } from "lucide-react";

type Milestone = {
  id: string;
  period: string;
  kind: string;
  title: string;
  subtitle: string;
  detail: string;
  highlights: string[];
  accent: string;
  icon: typeof GraduationCap;
};

const MILESTONES: Milestone[] = [
  {
    id: "edu",
    period: "2024 – 2028 · Pursuing",
    kind: "EDUCATION",
    title: "B.Tech — Artificial Intelligence & Data Science",
    subtitle: "SNS College of Technology · CGPA 8.34",
    detail:
      "Building a strong foundation in machine learning, data structures, relational databases, and software engineering while applying concepts in practical prototypes.",
    highlights: ["CGPA: 8.34", "Python, Java, C, SQL", "Applied ML & Vision"],
    accent: "var(--violet)",
    icon: GraduationCap,
  },
  {
    id: "exp",
    period: "Jun – Jul 2025",
    kind: "EXPERIENCE",
    title: "Data & Web Intern",
    subtitle: "Ravenan Technologies",
    detail:
      "Worked with product datasets, structured reporting, web data collection, and automation workflows in a real engineering environment.",
    highlights: ["Product datasets", "Reporting workflows", "Web data & automation"],
    accent: "var(--cyan)",
    icon: Briefcase,
  },
  {
    id: "build",
    period: "2025 – Present",
    kind: "ENGINEERING FOCUS",
    title: "Full-Stack & ML System Prototypes",
    subtitle: "AI/ML & Full Stack Developer",
    detail:
      "Connecting predictive models and computer vision pipelines with clean, understandable interfaces using FastAPI, Next.js, PostgreSQL, and Docker.",
    highlights: ["LightGBM & Scikit-learn", "FastAPI + Next.js", "PostgreSQL & Docker"],
    accent: "var(--blue)",
    icon: Compass,
  },
  {
    id: "next",
    period: "Currently Exploring",
    kind: "LEARNING MILESTONE",
    title: "Generative AI, RAG & Agentic Workflows",
    subtitle: "Next Layer of Engineering",
    detail:
      "Studying retrieval-augmented generation, LangChain, LangGraph, model evaluation, and system design to build reliable AI-assisted applications.",
    highlights: ["Generative AI & RAG", "LangChain & LangGraph", "Model evaluation"],
    accent: "var(--emerald)",
    icon: Sparkles,
  },
];

export default function EngineeringJourney() {
  const [selectedId, setSelectedId] = useState<string>("edu");
  const active = MILESTONES.find((m) => m.id === selectedId) ?? MILESTONES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="journey-wrap">
      <div className="journey-track" role="tablist" aria-label="Engineering journey milestones">
        {MILESTONES.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={isSelected ? "journey-node active" : "journey-node"}
              style={{ "--node-accent": item.accent } as React.CSSProperties}
              onClick={() => setSelectedId(item.id)}
            >
              <span className="journey-step-num">0{idx + 1}</span>
              <span className="journey-node-icon">
                <Icon size={17} />
              </span>
              <span className="journey-node-meta">
                <small>{item.period}</small>
                <strong>{item.title}</strong>
              </span>
            </button>
          );
        })}
      </div>

      <article className="surface journey-detail" role="tabpanel" aria-live="polite">
        <div className="journey-detail-head">
          <span
            className="surface-icon"
            style={{
              background: `color-mix(in srgb, ${active.accent} 16%, transparent)`,
              color: active.accent,
            }}
          >
            <ActiveIcon size={22} />
          </span>
          <div>
            <span className="eyebrow">
              {active.kind} · {active.period}
            </span>
            <h3>{active.title}</h3>
            <p className="journey-subtitle">{active.subtitle}</p>
          </div>
        </div>
        <p className="journey-description">{active.detail}</p>
        <div className="journey-highlights">
          {active.highlights.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
      </article>
    </div>
  );
}
