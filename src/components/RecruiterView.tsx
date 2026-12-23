"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Briefcase,
  Code,
  GraduationCap,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio-profile";
import { projects, type Project } from "./project-data";
import { Github, Linkedin } from "./Icons";
import { usePortfolioMode } from "./PortfolioModeProvider";
import StatsDashboard from "./StatsDashboard";

export default function RecruiterView() {
  const { setMode } = usePortfolioMode();
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef<HTMLElement | null>(null);

  const openCaseStudy = (project: Project, trigger: HTMLElement) => {
    pending.current = trigger;
    setSelected(project);
    dialog.current?.showModal();
  };

  return (
    <div className="recruiter-shell">
      <section className="section container recruiter-top" id="recruiter-overview">
        <div className="recruiter-banner surface">
          <div className="recruiter-identity">
            <div className="recruiter-avatar">
              <Image
                src="/assets/profile-v2.webp"
                alt={PROFILE.name}
                width={180}
                height={180}
                preload
              />
            </div>
            <div>
              <div className="eyebrow intro-label">
                <span className="status-dot" /> RECRUITER MODE · FAST OVERVIEW
              </div>
              <h1 className="recruiter-name">
                {PROFILE.name} <span className="gradient-text">— {PROFILE.title}</span>
              </h1>
              <p className="recruiter-summary">{PROFILE.summary}</p>
              <div className="hero-actions" style={{ marginTop: 18 }}>
                <a
                  className="button button-primary"
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={18} /> GitHub <ArrowUpRight size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Braces size={18} /> LeetCode <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => setMode("experience")}
                >
                  <Sparkles size={16} /> Switch to Experience Mode
                </button>
              </div>
            </div>
          </div>

          <div className="recruiter-facts-grid">
            <div className="recruiter-fact-box">
              <span className="eyebrow">
                <GraduationCap size={14} /> EDUCATION
              </span>
              <strong>{PROFILE.education.degree}</strong>
              <p>
                {PROFILE.education.institution} · {PROFILE.education.period}
              </p>
              <span className="recruiter-highlight">CGPA: {PROFILE.education.cgpa}</span>
            </div>
            <div className="recruiter-fact-box">
              <span className="eyebrow">
                <Briefcase size={14} /> EXPERIENCE
              </span>
              <strong>{PROFILE.experience.role}</strong>
              <p>
                {PROFILE.experience.organization} · {PROFILE.experience.period}
              </p>
              <span className="muted">{PROFILE.experience.summary}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section container recruiter-section" id="recruiter-projects">
        <div className="recruiter-head">
          <div>
            <p className="eyebrow section-label">
              <span /> SELECTED PROJECTS
            </p>
            <h2 className="section-title">
              Project <span className="gradient-text">Case Studies.</span>
            </h2>
          </div>
          <span className="muted" style={{ fontSize: 12 }}>
            Concept architectures &amp; prototypes · No fabricated metrics
          </span>
        </div>

        <div className="recruiter-project-list">
          {projects.map((p, idx) => (
            <article key={p.id} className={`surface recruiter-project-row accent-${p.accent}`}>
              <div className="recruiter-project-main">
                <div className="project-meta">
                  <span className="project-meta-left">
                    <span className="project-number">0{idx + 1}</span>
                    <span>{p.category}</span>
                  </span>
                  <span className="project-status">
                    <span />
                    {p.status}
                  </span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <p className="recruiter-arch">
                  <strong>Architecture:</strong> {p.architecture}
                </p>
                <div className="tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="recruiter-project-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={(e) => openCaseStudy(p, e.currentTarget)}
                >
                  Case study <ArrowRight size={15} />
                </button>
                {p.source && (
                  <a
                    className="button button-secondary"
                    href={p.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Code size={15} /> Source <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-divider recruiter-section" id="recruiter-skills">
        <div className="container">
          <p className="eyebrow section-label">
            <span /> TECHNICAL MATRIX
          </p>
          <h2 className="section-title">
            Core <span className="gradient-text">Skills.</span>
          </h2>
          <div className="recruiter-skills-grid">
            {PROFILE.skills.map((grp) => (
              <div key={grp.group} className="surface recruiter-skill-box">
                <h3>{grp.group}</h3>
                <div className="tags">
                  {grp.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container recruiter-section" id="activity">
        <StatsDashboard />
      </section>

      <dialog
        className={`project-dialog ${selected ? `accent-${selected.accent}` : ""}`}
        ref={dialog}
        aria-labelledby="recruiter-dialog-title"
        onClose={() => {
          setSelected(null);
          pending.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        {selected && (
          <div>
            <div className="dialog-top">
              <span className="project-status">
                <span />
                {selected.status}
              </span>
              <button
                type="button"
                className="icon-button"
                aria-label="Close case study"
                onClick={() => dialog.current?.close()}
              >
                <X size={22} />
              </button>
            </div>
            <p className="eyebrow">{selected.category}</p>
            <h2 id="recruiter-dialog-title">{selected.title}</h2>
            <p className="dialog-intro">{selected.description}</p>
            <div className="case-section">
              <h3>Problem Statement</h3>
              <p>{selected.problem}</p>
            </div>
            <div className="case-section">
              <h3>Solution &amp; Approach</h3>
              <p>{selected.approach}</p>
            </div>
            <div className="case-section">
              <h3>System Architecture</h3>
              <p>{selected.architecture}</p>
            </div>
            <div className="case-section">
              <h3>Technical Challenges</h3>
              <p>{selected.challenges}</p>
            </div>
            <div className="case-section">
              <h3>Next Steps</h3>
              <p>{selected.next}</p>
            </div>
            {selected.source && (
              <a
                className="button button-secondary dialog-source"
                href={selected.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                View repository <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
