"use client";

import { useState } from "react";
import {
  Braces,
  CircuitBoard,
  Cloud,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import styles from "@/app/design-preview/preview.module.css";

type DomainId =
  | "languages"
  | "ai"
  | "frontend"
  | "backend"
  | "databases"
  | "infra";

type TechItem = {
  name: string;
  domain: DomainId;
  status: "used" | "learning";
  purpose: string;
  usage: string;
  projects: string[];
};

const DOMAINS: {
  id: DomainId;
  label: string;
  short: string;
  icon: typeof Braces;
  x: number;
  y: number;
}[] = [
  { id: "languages", label: "Programming Languages", short: "Languages", icon: Braces, x: 18, y: 24 },
  { id: "ai", label: "Artificial Intelligence & Machine Learning", short: "AI & ML", icon: CircuitBoard, x: 82, y: 24 },
  { id: "frontend", label: "Frontend Engineering", short: "Frontend", icon: Globe, x: 14, y: 54 },
  { id: "backend", label: "Backend Engineering", short: "Backend", icon: Server, x: 86, y: 54 },
  { id: "databases", label: "Databases & Storage", short: "Databases", icon: Database, x: 24, y: 82 },
  { id: "infra", label: "Infrastructure & Deployment", short: "Infrastructure", icon: Cloud, x: 76, y: 82 },
];

const TECHNOLOGIES: TechItem[] = [
  {
    name: "Python",
    domain: "languages",
    status: "used",
    purpose: "General-purpose programming language widely used for machine learning, data analysis, and backend APIs.",
    usage: "Dinesh's primary language for ML pipelines, computer vision preprocessing, CSV analytics, and FastAPI services.",
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield", "AI-Based Energy Optimization", "Sign Language to Text"],
  },
  {
    name: "TypeScript",
    domain: "languages",
    status: "used",
    purpose: "Statically typed superset of JavaScript for building reliable web interfaces.",
    usage: "Used to build type-safe React and Next.js frontend components.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Java",
    domain: "languages",
    status: "used",
    purpose: "Object-oriented language used for core software engineering and data structures.",
    usage: "Applied in academic computer science coursework and algorithmic problem solving.",
    projects: [],
  },
  {
    name: "C",
    domain: "languages",
    status: "used",
    purpose: "Procedural systems language for understanding memory and low-level execution.",
    usage: "Used in foundational programming and systems coursework.",
    projects: [],
  },
  {
    name: "SQL",
    domain: "languages",
    status: "used",
    purpose: "Declarative query language for managing and analyzing relational databases.",
    usage: "Used to structure tables and query trip and application records in PostgreSQL and MySQL.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "HTML / CSS",
    domain: "languages",
    status: "used",
    purpose: "Core web markup and styling standards for accessible, responsive layouts.",
    usage: "Used to craft responsive interfaces, custom animations, and dual-theme designs.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "LightGBM",
    domain: "ai",
    status: "used",
    purpose: "Fast gradient-boosted decision tree framework for tabular prediction tasks.",
    usage: "Explored for estimating stop-level bus arrival times from simulated route features.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Scikit-learn",
    domain: "ai",
    status: "used",
    purpose: "Python machine learning library for classification, regression, and model evaluation.",
    usage: "Used in JobShield to compare text-classification models and extract risk signals.",
    projects: ["JobShield"],
  },
  {
    name: "TensorFlow",
    domain: "ai",
    status: "used",
    purpose: "End-to-end deep learning framework for training and running neural networks.",
    usage: "Used to build and evaluate gesture classification models.",
    projects: ["Sign Language to Text"],
  },
  {
    name: "Keras",
    domain: "ai",
    status: "used",
    purpose: "High-level neural network API running on top of TensorFlow.",
    usage: "Used to prototype image classification layers for hand-gesture recognition.",
    projects: ["Sign Language to Text"],
  },
  {
    name: "OpenCV",
    domain: "ai",
    status: "used",
    purpose: "Computer vision library for image and video frame processing.",
    usage: "Captures camera frames and preprocesses hand regions before classification.",
    projects: ["Sign Language to Text"],
  },
  {
    name: "Pandas",
    domain: "ai",
    status: "used",
    purpose: "Tabular data analysis library for cleaning, transforming, and aggregating datasets.",
    usage: "Used to process CSV equipment logs and structure text/tabular datasets.",
    projects: ["AI-Based Energy Optimization", "JobShield"],
  },
  {
    name: "NumPy",
    domain: "ai",
    status: "used",
    purpose: "Numerical computing library for fast multi-dimensional array operations.",
    usage: "Supports image tensor normalization and numerical feature preparation.",
    projects: ["Sign Language to Text", "AI-Based Energy Optimization"],
  },
  {
    name: "Generative AI",
    domain: "ai",
    status: "learning",
    purpose: "Large language and multimodal models for summarization and assistive workflows.",
    usage: "Explored in Life Lens (Gemini API) and energy scheduling recommendation concepts.",
    projects: ["Life Lens", "AI-Based Energy Optimization"],
  },
  {
    name: "LangChain",
    domain: "ai",
    status: "learning",
    purpose: "Framework for composing LLM prompts, chains, and external tool integrations.",
    usage: "Currently learning orchestration patterns for structured AI workflows.",
    projects: [],
  },
  {
    name: "LangGraph",
    domain: "ai",
    status: "learning",
    purpose: "Graph-based orchestration for stateful, multi-step AI agent workflows.",
    usage: "Currently studying controlled agent state transitions and evaluation loops.",
    projects: [],
  },
  {
    name: "RAG",
    domain: "ai",
    status: "learning",
    purpose: "Retrieval-Augmented Generation to ground AI responses in verified documents.",
    usage: "Currently learning chunking, embeddings, and citation-backed retrieval.",
    projects: [],
  },
  {
    name: "AI agents",
    domain: "ai",
    status: "learning",
    purpose: "Tool-using AI systems designed to plan and execute multi-step tasks safely.",
    usage: "Currently exploring guardrails, reliability, and evaluation strategies.",
    projects: [],
  },
  {
    name: "Azure AI",
    domain: "ai",
    status: "learning",
    purpose: "Cloud AI services for deploying and managing machine learning workloads.",
    usage: "Currently learning cloud-hosted AI integration patterns.",
    projects: [],
  },
  {
    name: "React",
    domain: "frontend",
    status: "used",
    purpose: "Component-based UI library for building interactive web applications.",
    usage: "Used to build modular, stateful web interfaces across full-stack prototypes.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Next.js",
    domain: "frontend",
    status: "used",
    purpose: "React framework with App Router, server routes, and optimized asset delivery.",
    usage: "Powers the parent-facing transit portal concept and this portfolio.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Tailwind CSS",
    domain: "frontend",
    status: "used",
    purpose: "Utility-first CSS framework for rapid, consistent responsive styling.",
    usage: "Used to structure responsive layouts alongside scoped custom CSS.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "FlutterFlow",
    domain: "frontend",
    status: "used",
    purpose: "Cross-platform mobile UI builder for rapid application prototyping.",
    usage: "Used to design and connect the Life Lens mobile interface prototype.",
    projects: ["Life Lens"],
  },
  {
    name: "FastAPI",
    domain: "backend",
    status: "used",
    purpose: "High-performance Python web framework for building typed REST APIs.",
    usage: "Serves ML inference endpoints for ETA prediction and listing risk scoring.",
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield"],
  },
  {
    name: "PostgreSQL",
    domain: "databases",
    status: "used",
    purpose: "Open-source relational database for structured, transactional data.",
    usage: "Stores simulated route, stop, and trip records in full-stack prototypes.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "MySQL",
    domain: "databases",
    status: "used",
    purpose: "Widely used relational database management system.",
    usage: "Used in academic database coursework and SQL query exercises.",
    projects: [],
  },
  {
    name: "Firebase",
    domain: "databases",
    status: "used",
    purpose: "Cloud backend platform providing authentication and real-time storage.",
    usage: "Connects the Life Lens mobile prototype to user state and cloud data.",
    projects: ["Life Lens"],
  },
  {
    name: "Redis",
    domain: "databases",
    status: "used",
    purpose: "In-memory key-value data store for fast caching and state lookups.",
    usage: "Explored for caching frequent API responses and lightweight state.",
    projects: [],
  },
  {
    name: "Docker",
    domain: "infra",
    status: "used",
    purpose: "Container platform for packaging applications with consistent dependencies.",
    usage: "Containerizes backend APIs and database services for reproducible local runs.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Git",
    domain: "infra",
    status: "used",
    purpose: "Distributed version control system for tracking source code changes.",
    usage: "Used across all projects for safe checkpoints, branching, and history.",
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield", "Life Lens", "Sign Language to Text"],
  },
  {
    name: "GitHub",
    domain: "infra",
    status: "used",
    purpose: "Code hosting platform for repositories and open-source collaboration.",
    usage: "Hosts public project repositories and powers live profile stats on this site.",
    projects: ["Life Lens", "Sign Language to Text"],
  },
];

export default function TechnologyCore() {
  const reduced = useReducedMotion();
  const [selectedDomain, setSelectedDomain] = useState<DomainId>("ai");
  const [selectedTech, setSelectedTech] = useState<string>("Python");

  const domainNodes = TECHNOLOGIES.filter((t) => t.domain === selectedDomain);
  const activeTech = TECHNOLOGIES.find((t) => t.name === selectedTech) ?? TECHNOLOGIES[0];
  const activeDomain = DOMAINS.find((d) => d.id === activeTech.domain) ?? DOMAINS[0];

  const chooseDomain = (id: DomainId) => {
    setSelectedDomain(id);
    const first = TECHNOLOGIES.find((t) => t.domain === id);
    if (first) setSelectedTech(first.name);
  };

  return (
    <div className={styles.techCoreGrid}>
      <div className={styles.techCorePanel}>
        <div className={styles.techCoreHead}>
          <div>
            <span className={styles.techEyebrow}>SYSTEM TOPOLOGY</span>
            <h3>Interactive Technology Core</h3>
          </div>
          <div className={styles.techLegend}>
            <span>
              <i className={`${styles.legendDot} ${styles.legendUsed}`} /> Used
            </span>
            <span>
              <i className={`${styles.legendDot} ${styles.legendLearning}`} /> Learning
            </span>
          </div>
        </div>

        {/* Desktop Network Canvas */}
        <div className={styles.techNetworkCanvas} role="group" aria-label="Technology domains">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className={styles.techNetworkSvg}
            aria-hidden="true"
          >
            {DOMAINS.map((dom, idx) => {
              const active = dom.id === selectedDomain;
              return (
                <g key={dom.id}>
                  <line
                    x1="50"
                    y1="50"
                    x2={dom.x}
                    y2={dom.y}
                    className={active ? styles.techEdgeActive : styles.techEdge}
                  />
                  {!reduced && (
                    <circle r="1.2" className={active ? styles.techPulseActive : styles.techPulse}>
                      <animateMotion
                        dur={`${2.5 + idx * 0.3}s`}
                        repeatCount="indefinite"
                        path={`M 50 50 L ${dom.x} ${dom.y}`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          <div className={styles.techCoreCenter} aria-hidden="true">
            <Cpu size={20} />
            <span>AETHER CORE</span>
          </div>

          {DOMAINS.map((dom) => {
            const Icon = dom.icon;
            const active = dom.id === selectedDomain;
            return (
              <button
                key={dom.id}
                type="button"
                aria-pressed={active}
                style={{ left: `${dom.x}%`, top: `${dom.y}%` }}
                className={`${styles.techDomainNode} ${active ? styles.techDomainNodeActive : ""}`}
                onClick={() => chooseDomain(dom.id)}
              >
                <Icon size={15} />
                <span>{dom.short}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile / Reduced-Motion Domain Tabs */}
        <div className={styles.techDomainTabs} role="tablist" aria-label="Select technology domain">
          {DOMAINS.map((dom) => {
            const Icon = dom.icon;
            const active = dom.id === selectedDomain;
            return (
              <button
                key={dom.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.exhibitChip} ${active ? styles.exhibitChipActive : ""}`}
                onClick={() => chooseDomain(dom.id)}
              >
                <Icon size={13} style={{ display: "inline", marginRight: 5 }} />
                {dom.short}
              </button>
            );
          })}
        </div>

        {/* Technologies in Selected Domain */}
        <div className={styles.techPicker}>
          <span className={styles.techEyebrow}>
            {DOMAINS.find((d) => d.id === selectedDomain)?.label}
          </span>
          <div className={styles.exhibitChipRow}>
            {domainNodes.map((node) => {
              const active = node.name === selectedTech;
              return (
                <button
                  key={node.name}
                  type="button"
                  aria-pressed={active}
                  className={`${styles.techNodePill} ${active ? styles.techNodePillActive : ""}`}
                  onClick={() => setSelectedTech(node.name)}
                >
                  <i
                    className={`${styles.legendDot} ${
                      node.status === "used" ? styles.legendUsed : styles.legendLearning
                    }`}
                    aria-hidden="true"
                  />
                  <span>{node.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Technology Inspector */}
      <aside className={styles.techInspector} aria-live="polite">
        <div className={styles.techInspectorTop}>
          <span className={styles.railStatus}>{activeDomain.label}</span>
          <span
            className={`${styles.techStatusBadge} ${
              activeTech.status === "used" ? styles.techStatusUsed : styles.techStatusLearning
            }`}
          >
            {activeTech.status === "used" ? "Used in projects" : "Currently learning"}
          </span>
        </div>

        <h3 className={styles.techInspectorTitle}>{activeTech.name}</h3>

        <div className={styles.techDetailBlock}>
          <span className={styles.techEyebrow}>PURPOSE</span>
          <p>{activeTech.purpose}</p>
        </div>

        <div className={styles.techDetailBlock}>
          <span className={styles.techEyebrow}>HOW DINESH USES IT</span>
          <p>{activeTech.usage}</p>
        </div>

        <div className={styles.techDetailBlock}>
          <span className={styles.techEyebrow}>PROJECT CONNECTIONS</span>
          {activeTech.projects.length > 0 ? (
            <div className={styles.techProjectList}>
              {activeTech.projects.map((proj) => (
                <a key={proj} href="#aether-projects" className={styles.techProjectLink}>
                  <Layers size={13} />
                  <span>{proj}</span>
                </a>
              ))}
            </div>
          ) : (
            <p>Applied in coursework, algorithmic practice, or active self-directed study.</p>
          )}
        </div>
      </aside>
    </div>
  );
}
