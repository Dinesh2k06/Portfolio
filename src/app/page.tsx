"use client";

import dynamic from "next/dynamic";
import type { PointerEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  Code,
  GraduationCap,
  Terminal,
  Workflow,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/ProjectCard";
import StatsDashboard from "@/components/StatsDashboard";
import DeveloperTerminal from "@/components/DeveloperTerminal";
import EngineeringLab from "@/components/EngineeringLab";
import EngineeringJourney from "@/components/EngineeringJourney";
import { Github, Linkedin } from "@/components/Icons";
import {
  CursorSpotlight,
  MagneticButton,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const AIPlayground = dynamic(() => import("@/components/AIPlayground"), {
  ssr: false,
  loading: () => (
    <div className="surface playground-shell" aria-busy="true">
      <div className="skeleton-stack">
        <span className="skeleton-line" />
        <span className="skeleton-line short" />
      </div>
    </div>
  ),
});

const approachSteps = ["Understand", "Experiment", "Build", "Iterate"];

export default function Home() {
  const reduced = useReducedMotion();

  function onContactMove(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--cx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    e.currentTarget.style.setProperty("--cy", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  }

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <CursorSpotlight />
      <Header />
      <main>
        <Hero />

        <section className="section container" id="projects">
          <Reveal>
            <Projects />
          </Reveal>
        </section>

        <section className="section section-divider" id="about">
          <div className="container">
            <Reveal>
              <p className="eyebrow section-label">
                <span /> 02 / ABOUT &amp; JOURNEY
              </p>
              <h2 className="section-title">
                Curious by nature.
                <br />
                <span className="gradient-text">Engineer by choice.</span>
              </h2>
            </Reveal>

            <StaggerGroup className="about-grid">
              <StaggerItem className="surface about-bio">
                <div className="surface-icon">
                  <Terminal size={22} />
                </div>
                <h3>From curiosity to creation.</h3>
                <p>
                  I’m Dinesh S, an AI/ML &amp; Full Stack Developer and third-year B.Tech Artificial
                  Intelligence &amp; Data Science student. My focus is on building software that
                  combines machine learning with useful, understandable user experiences.
                </p>
                <p>
                  I like working through the whole process: understanding a problem, experimenting
                  with data, building a model, creating an interface and making the pieces work
                  together.
                </p>
                <div className="mini-code">
                  <span>
                    <span className="code-keyword">const</span> direction ={" "}
                    <span className="code-string">&quot;learn → build → improve&quot;</span>;
                  </span>
                </div>
              </StaggerItem>

              <StaggerItem className="surface education-card">
                <div className="surface-icon violet">
                  <GraduationCap size={24} />
                </div>
                <span className="eyebrow">EDUCATION</span>
                <h3>B.Tech — AI &amp; Data Science</h3>
                <p>SNS College of Technology</p>
                <div className="education-score">
                  <span className="gradient-text">8.34</span>
                  <span>
                    CGPA
                    <br />
                    2024–2028 · Pursuing
                  </span>
                </div>
              </StaggerItem>

              <StaggerItem className="surface experience-card">
                <div className="surface-icon cyan">
                  <Briefcase size={22} />
                </div>
                <span className="eyebrow">EXPERIENCE</span>
                <h3>Data &amp; Web Intern</h3>
                <p>Ravenan Technologies · Jun–Jul 2025</p>
                <p className="experience-description">
                  Worked with product datasets, reporting, web data collection and automation.
                </p>
              </StaggerItem>

              <StaggerItem className="surface approach-card">
                <span className="surface-icon pink">
                  <Workflow size={22} />
                </span>
                <h3>How I approach problems</h3>
                <div className="approach-flow">
                  {approachSteps.map((step, i) => (
                    <div key={step} className="approach-step">
                      <span>{step}</span>
                      {i < approachSteps.length - 1 && <ArrowRight size={14} aria-hidden="true" />}
                    </div>
                  ))}
                </div>
              </StaggerItem>
            </StaggerGroup>

            <Reveal delay={0.08}>
              <EngineeringJourney />
            </Reveal>
          </div>
        </section>

        <section className="section container" id="skills">
          <Reveal>
            <p className="eyebrow section-label">
              <span /> 03 / ENGINEERING LAB
            </p>
            <h2 className="section-title">
              Interactive <span className="gradient-text">Engineering Lab.</span>
            </h2>
            <p className="section-lead">
              Explore the technologies across my stack, organized by domain. Select any node to
              inspect its purpose, how I apply it, and its project connections.
            </p>
            <EngineeringLab />
          </Reveal>
        </section>

        <section className="section section-divider" id="playground">
          <div className="container">
            <Reveal>
              <p className="eyebrow section-label">
                <span /> 04 / AI PLAYGROUND
              </p>
              <h2 className="section-title">
                Interactive <span className="gradient-text">AI demonstrations.</span>
              </h2>
              <p className="section-lead">
                Lightweight educational simulations using synthetic data to illustrate ETA logic,
                classification boundaries, and linear regression trends.
              </p>
              <AIPlayground />
            </Reveal>
          </div>
        </section>

        <section className="section container" id="activity">
          <Reveal>
            <StatsDashboard />
          </Reveal>
        </section>

        <section className="section section-divider" id="terminal">
          <div className="container">
            <Reveal>
              <div className="section-heading">
                <div>
                  <p className="eyebrow section-label">
                    <span /> 06 / INTERACTIVE TERMINAL
                  </p>
                  <h2 className="section-title">
                    Explore via <span className="gradient-text">CLI.</span>
                  </h2>
                  <p className="section-lead">
                    A safe simulated command-line interface to inspect my background, projects,
                    stack, and theme.
                  </p>
                </div>
              </div>
              <DeveloperTerminal />
            </Reveal>
          </div>
        </section>

        <section className="section container" id="contact">
          <Reveal>
            <div className="contact-panel" onPointerMove={onContactMove}>
              <div className="contact-decoration" aria-hidden="true" />
              <div className="contact-spotlight" aria-hidden="true" />
              <div className="contact-copy">
                <p className="eyebrow section-label">
                  <span /> 07 / GET IN TOUCH
                </p>
                <h2>
                  Let’s build something
                  <br />
                  <span className="gradient-text">meaningful.</span>
                </h2>
                <p>
                  Open to connecting about AI, software engineering, projects and learning
                  opportunities.
                </p>
                <div className="contact-actions">
                  <MagneticButton>
                    <a
                      className="button button-primary"
                      href="https://linkedin.com/in/dinesh--s"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin size={20} /> Connect on LinkedIn <ArrowUpRight size={17} />
                    </a>
                  </MagneticButton>
                  <MagneticButton strength={0.18}>
                    <a
                      className="button button-secondary"
                      href="https://github.com/Dinesh2k06"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={20} /> GitHub <ArrowUpRight size={17} />
                    </a>
                  </MagneticButton>
                </div>
              </div>
              <span className="contact-symbol" aria-hidden="true">
                <Code size={160} strokeWidth={0.8} />
              </span>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="container footer">
        <div>
          <a className="wordmark" href="#home">
            <span className="brand-icon" aria-hidden="true">
              D<span>.</span>
            </span>
            <span>Dinesh S</span>
          </a>
          <span className="footer-copy">
            <span className="status-dot" aria-hidden="true" /> Open to AI/ML &amp; Full-Stack
            opportunities
          </span>
        </div>
        <span>© {new Date().getFullYear()} Dinesh S</span>
        <a href="#home" className="back-top">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}
