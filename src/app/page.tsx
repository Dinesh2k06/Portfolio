"use client";

import { useState, type PointerEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Braces,
  Briefcase,
  CircuitBoard,
  Code,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Terminal,
  Workflow,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/ProjectCard";
import StatsDashboard from "@/components/StatsDashboard";
import DeveloperTerminal from "@/components/DeveloperTerminal";
import TechMarquee from "@/components/TechMarquee";
import { Github, Linkedin } from "@/components/Icons";
import {
  CursorSpotlight,
  MagneticButton,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";

const toolkit = [
  {
    icon: Braces,
    title: "Languages",
    description: "Core programming",
    skills: ["Python", "Java", "C", "TypeScript", "SQL", "HTML / CSS"],
  },
  {
    icon: CircuitBoard,
    title: "AI & machine learning",
    description: "Model development and data",
    skills: ["Scikit-learn", "TensorFlow", "Keras", "LightGBM", "OpenCV", "Pandas", "NumPy"],
  },
  {
    icon: Globe,
    title: "Full-stack development",
    description: "Interfaces and APIs",
    skills: ["React", "Next.js", "FastAPI", "Tailwind CSS", "FlutterFlow"],
  },
  {
    icon: Database,
    title: "Data & infrastructure",
    description: "Storage, deployment and tools",
    skills: ["PostgreSQL", "MySQL", "Firebase", "Docker", "Git", "GitHub", "Redis"],
  },
];

const skillContext: Record<string, string> = {
  Python: "Primary language for ML pipelines, data analysis, and FastAPI backends.",
  Java: "Object-oriented programming and core computer science coursework.",
  C: "Foundational systems programming and algorithmic problem solving.",
  TypeScript: "Type-safe full-stack interfaces in React and Next.js.",
  SQL: "Relational schema design and analytical queries.",
  "HTML / CSS": "Semantic layouts, responsive design, and custom motion styling.",
  "Scikit-learn": "Classification pipelines and model evaluation in JobShield.",
  TensorFlow: "Deep learning and gesture classification in Sign Language to Text.",
  Keras: "Neural network prototyping for computer vision.",
  LightGBM: "Gradient-boosted ETA prediction in Bus Arrival & Delay Prediction.",
  OpenCV: "Camera frame capture and gesture preprocessing.",
  Pandas: "Tabular data cleaning, CSV energy modeling, and feature engineering.",
  NumPy: "Numerical array operations for ML and vision pipelines.",
  React: "Interactive component architecture and state management.",
  "Next.js": "App Router, server routes, and modern web interfaces.",
  FastAPI: "High-speed Python APIs for serving ML predictions.",
  "Tailwind CSS": "Utility-first styling and rapid UI iteration.",
  FlutterFlow: "Cross-platform mobile UI prototyping in Life Lens.",
  PostgreSQL: "Structured persistence for full-stack applications.",
  MySQL: "Relational database coursework and query practice.",
  Firebase: "Auth and cloud backend integration in Life Lens.",
  Docker: "Containerized development and reproducible environments.",
  Git: "Version control across all coursework and personal builds.",
  GitHub: "Source hosting, collaboration, and open-source repositories.",
  Redis: "In-memory caching and fast key-value state.",
};

const learning = [
  "Generative AI",
  "LangChain",
  "LangGraph",
  "RAG",
  "AI agents",
  "Azure AI",
  "Model evaluation",
  "System design",
];

const approachSteps = ["Understand", "Experiment", "Build", "Iterate"];

export default function Home() {
  const reduced = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState<string>("Python");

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
                <span /> 02 / ABOUT ME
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
                  I’m Dinesh S, a third-year B.Tech Artificial Intelligence &amp; Data Science
                  student. My focus is on building software that combines machine learning with
                  useful, understandable user experiences.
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
          </div>
        </section>

        <section className="section container" id="skills">
          <Reveal>
            <p className="eyebrow section-label">
              <span /> 03 / TECH STACK
            </p>
            <h2 className="section-title">
              My <span className="gradient-text">toolkit.</span>
            </h2>
            <p className="section-lead">
              Technologies I have worked with or am exploring through coursework and projects.
              Select any technology to inspect how I apply it.
            </p>
          </Reveal>

          <TechMarquee activeSkill={activeSkill} onSelect={setActiveSkill} />

          <div className="skill-inspector surface" role="status" aria-live="polite">
            <span className="eyebrow">SELECTED TECHNOLOGY</span>
            <div className="skill-inspector-row">
              <strong className="gradient-text">{activeSkill}</strong>
              <p>{skillContext[activeSkill] ?? "Core technology in my engineering workflow."}</p>
            </div>
          </div>

          <StaggerGroup className="skills-grid">
            {toolkit.map((group) => (
              <StaggerItem key={group.title} className="surface skill-card">
                <div className="skill-head">
                  <span className="surface-icon">
                    <group.icon size={23} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="skill-pills">
                  {group.skills.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={activeSkill === item ? "skill-pill active" : "skill-pill"}
                      aria-pressed={activeSkill === item}
                      onMouseEnter={() => setActiveSkill(item)}
                      onFocus={() => setActiveSkill(item)}
                      onClick={() => setActiveSkill(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1}>
            <article className="surface learning-card">
              <div>
                <span className="surface-icon violet">
                  <Layers size={23} />
                </span>
                <div>
                  <h3>Currently exploring</h3>
                  <p>Building the next layer of knowledge.</p>
                </div>
              </div>
              <div className="learning-tags">
                {learning.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          </Reveal>
        </section>

        <section className="section section-divider" id="activity">
          <div className="container">
            <Reveal>
              <StatsDashboard />
            </Reveal>
          </div>
        </section>

        <section className="section container" id="terminal">
          <Reveal>
            <div className="section-heading">
              <div>
                <p className="eyebrow section-label">
                  <span /> 05 / INTERACTIVE TERMINAL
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
        </section>

        <section className="section container" id="contact">
          <Reveal>
            <div className="contact-panel" onPointerMove={onContactMove}>
              <div className="contact-decoration" aria-hidden="true" />
              <div className="contact-spotlight" aria-hidden="true" />
              <div className="contact-copy">
                <p className="eyebrow section-label">
                  <span /> 06 / GET IN TOUCH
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
