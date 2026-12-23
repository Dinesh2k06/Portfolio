"use client";

import { useState } from "react";
import {
  ArrowRight,
  Braces,
  CircuitBoard,
  Cloud,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import TechMarquee from "./TechMarquee";

type DomainId =
  | "languages"
  | "ai"
  | "frontend"
  | "backend"
  | "databases"
  | "infra";

type TechNode = {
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
  color: string;
  icon: typeof Braces;
  x: number;
  y: number;
}[] = [
  {
    id: "languages",
    label: "Programming languages",
    short: "Languages",
    color: "#00E5FF",
    icon: Braces,
    x: 18,
    y: 24,
  },
  {
    id: "ai",
    label: "AI and ML",
    short: "AI & ML",
    color: "#8B5CF6",
    icon: CircuitBoard,
    x: 82,
    y: 24,
  },
  {
    id: "frontend",
    label: "Frontend development",
    short: "Frontend",
    color: "#3B82F6",
    icon: Globe,
    x: 14,
    y: 54,
  },
  {
    id: "backend",
    label: "Backend development",
    short: "Backend",
    color: "#34D399",
    icon: Server,
    x: 86,
    y: 54,
  },
  {
    id: "databases",
    label: "Databases and caching",
    short: "Databases",
    color: "#EC4899",
    icon: Database,
    x: 24,
    y: 82,
  },
  {
    id: "infra",
    label: "Infrastructure and deployment",
    short: "Infrastructure",
    color: "#00E5FF",
    icon: Cloud,
    x: 76,
    y: 82,
  },
];

const TECH_NODES: TechNode[] = [
  {
    name: "Python",
    domain: "languages",
    status: "used",
    purpose: "Core language for machine learning, data processing, and backend APIs.",
    usage: "Used across data preparation, model training, computer vision, and FastAPI services.",
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield", "AI-Based Energy Optimization", "Sign Language to Text"],
  },
  {
    name: "TypeScript",
    domain: "languages",
    status: "used",
    purpose: "Type-safe JavaScript for reliable frontend and full-stack web interfaces.",
    usage: "Used to build structured React and Next.js UIs with strict type checking.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Java",
    domain: "languages",
    status: "used",
    purpose: "Object-oriented programming and data structures foundation.",
    usage: "Applied in academic coursework and algorithmic problem solving.",
    projects: [],
  },
  {
    name: "C",
    domain: "languages",
    status: "used",
    purpose: "Low-level procedural programming and memory fundamentals.",
    usage: "Used in core computer science and systems foundations.",
    projects: [],
  },
  {
    name: "SQL",
    domain: "languages",
    status: "used",
    purpose: "Structured querying and relational data modeling.",
    usage: "Used to design schemas and query application data in PostgreSQL and MySQL.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "HTML / CSS",
    domain: "languages",
    status: "used",
    purpose: "Semantic document structure, responsive layouts, and visual styling.",
    usage: "Used to craft accessible, responsive interfaces and custom animations.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "LightGBM",
    domain: "ai",
    status: "used",
    purpose: "Gradient-boosted decision trees for fast tabular prediction.",
    usage: "Explored for predicting stop-level bus arrival times from simulated trip features.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Scikit-learn",
    domain: "ai",
    status: "used",
    purpose: "Classical machine learning pipelines, classification, and evaluation.",
    usage: "Used to compare text-classification models and surface explainable risk signals.",
    projects: ["JobShield"],
  },
  {
    name: "TensorFlow",
    domain: "ai",
    status: "used",
    purpose: "Deep learning framework for neural network training and inference.",
    usage: "Used to train and run hand-gesture classification models.",
    projects: ["Sign Language to Text"],
  },
  {
    name: "Keras",
    domain: "ai",
    status: "used",
    purpose: "High-level neural network API for rapid deep learning prototyping.",
    usage: "Used alongside TensorFlow for structuring vision classification layers.",
    projects: ["Sign Language to Text"],
  },
  {
    name: "OpenCV",
    domain: "ai",
    status: "used",
    purpose: "Computer vision library for real-time frame capture and preprocessing.",
    usage: "Captures camera frames and preprocesses hand-gesture regions before classification.",
    projects: ["Sign Language to Text"],
  },
  {
    name: "Pandas",
    domain: "ai",
    status: "used",
    purpose: "Tabular data manipulation, cleaning, and exploratory analysis.",
    usage: "Used to parse CSV equipment logs and prepare datasets for analysis.",
    projects: ["AI-Based Energy Optimization", "JobShield"],
  },
  {
    name: "NumPy",
    domain: "ai",
    status: "used",
    purpose: "Fast multi-dimensional array math and numerical preprocessing.",
    usage: "Supports image-tensor formatting and numerical feature computations.",
    projects: ["Sign Language to Text", "AI-Based Energy Optimization"],
  },
  {
    name: "Generative AI",
    domain: "ai",
    status: "learning",
    purpose: "LLM-powered reasoning, summarization, and assistive workflows.",
    usage: "Exploring prompt design, Gemini API integration, and safe application boundaries.",
    projects: ["Life Lens", "AI-Based Energy Optimization"],
  },
  {
    name: "LangChain",
    domain: "ai",
    status: "learning",
    purpose: "Composable orchestration for LLM chains, tools, and retrieval.",
    usage: "Currently learning patterns for structured tool calling and document workflows.",
    projects: [],
  },
  {
    name: "LangGraph",
    domain: "ai",
    status: "learning",
    purpose: "Stateful, multi-step agent graphs with controlled execution flows.",
    usage: "Currently exploring agentic state machines and evaluation loops.",
    projects: [],
  },
  {
    name: "RAG",
    domain: "ai",
    status: "learning",
    purpose: "Retrieval-Augmented Generation for grounding LLM outputs in external data.",
    usage: "Studying chunking, embeddings, and citation-backed retrieval architectures.",
    projects: [],
  },
  {
    name: "AI agents",
    domain: "ai",
    status: "learning",
    purpose: "Autonomous task planning and tool-using AI systems.",
    usage: "Exploring reliable guardrails, evaluation, and multi-step reasoning.",
    projects: [],
  },
  {
    name: "Azure AI",
    domain: "ai",
    status: "learning",
    purpose: "Cloud AI services and managed model deployment.",
    usage: "Currently learning cloud-hosted AI service integration.",
    projects: [],
  },
  {
    name: "React",
    domain: "frontend",
    status: "used",
    purpose: "Component-based UI library for interactive web applications.",
    usage: "Builds reusable, stateful interface components across web projects.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Next.js",
    domain: "frontend",
    status: "used",
    purpose: "Full-stack React framework with App Router and server endpoints.",
    usage: "Powers the parent-facing portal concept and this portfolio.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Tailwind CSS",
    domain: "frontend",
    status: "used",
    purpose: "Utility-first CSS framework for consistent, responsive design.",
    usage: "Speeds up layout iteration while keeping design tokens unified.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "FlutterFlow",
    domain: "frontend",
    status: "used",
    purpose: "Visual mobile app builder for rapid cross-platform UI prototyping.",
    usage: "Used to design and connect the mobile interface in Life Lens.",
    projects: ["Life Lens"],
  },
  {
    name: "FastAPI",
    domain: "backend",
    status: "used",
    purpose: "High-performance Python web framework for ML and data APIs.",
    usage: "Exposes model inference and classification endpoints with typed schemas.",
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield"],
  },
  {
    name: "PostgreSQL",
    domain: "databases",
    status: "used",
    purpose: "Reliable relational database for structured application data.",
    usage: "Stores simulated route, stop, and trip records in full-stack prototypes.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "MySQL",
    domain: "databases",
    status: "used",
    purpose: "Relational database management system.",
    usage: "Used in academic database coursework and structured data exercises.",
    projects: [],
  },
  {
    name: "Firebase",
    domain: "databases",
    status: "used",
    purpose: "Cloud-hosted backend, authentication, and real-time data store.",
    usage: "Connects the Life Lens mobile prototype to cloud storage and auth.",
    projects: ["Life Lens"],
  },
  {
    name: "Redis",
    domain: "databases",
    status: "used",
    purpose: "In-memory key-value store for caching and low-latency state.",
    usage: "Explored for caching frequent lookups and lightweight session state.",
    projects: [],
  },
  {
    name: "Docker",
    domain: "infra",
    status: "used",
    purpose: "Containerization for reproducible local and server environments.",
    usage: "Packages backend APIs and database services consistently.",
    projects: ["Parent Bus Arrival & Delay Prediction"],
  },
  {
    name: "Git",
    domain: "infra",
    status: "used",
    purpose: "Distributed version control for tracking code history.",
    usage: "Used daily for branching, checkpoints, and collaborative workflows.",
    projects: ["Parent Bus Arrival & Delay Prediction", "JobShield", "Life Lens", "Sign Language to Text"],
  },
  {
    name: "GitHub",
    domain: "infra",
    status: "used",
    purpose: "Code hosting, issue tracking, and open-source project sharing.",
    usage: "Hosts public repositories and integrates live stats on this portfolio.",
    projects: ["Life Lens", "Sign Language to Text"],
  },
];

export default function EngineeringLab() {
  const reduced = useReducedMotion();
  const [selectedDomain, setSelectedDomain] = useState<DomainId>("ai");
  const [selectedTech, setSelectedTech] = useState<string>("Python");

  const activeNode = TECH_NODES.find((t) => t.name === selectedTech) ?? TECH_NODES[0];
  const domainNodes = TECH_NODES.filter((t) => t.domain === selectedDomain);
  const activeDomainMeta = DOMAINS.find((d) => d.id === activeNode.domain) ?? DOMAINS[0];

  const handleSelectTech = (name: string) => {
    setSelectedTech(name);
    const found = TECH_NODES.find((t) => t.name === name);
    if (found) setSelectedDomain(found.domain);
  };

  return (
    <div className="lab-wrap">
      <TechMarquee activeSkill={selectedTech} onSelect={handleSelectTech} />

      <div className="lab-grid">
        {/* Interactive Network Graph (Desktop/Tablet) + Accessible Domain Switcher */}
        <div className="surface lab-network-card">
          <div className="lab-network-head">
            <div>
              <span className="eyebrow">SYSTEM TOPOLOGY</span>
              <h3>Interactive Engineering Network</h3>
            </div>
            <div className="lab-legend">
              <span>
                <i className="legend-dot used" /> Used
              </span>
              <span>
                <i className="legend-dot learning" /> Learning
              </span>
            </div>
          </div>

          <div className="lab-canvas" role="group" aria-label="Engineering domains network">
            <svg
              className="lab-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {DOMAINS.map((dom, idx) => {
                const isSelected = dom.id === selectedDomain;
                return (
                  <g key={dom.id}>
                    <line
                      x1="50"
                      y1="50"
                      x2={dom.x}
                      y2={dom.y}
                      className={isSelected ? "lab-edge active" : "lab-edge"}
                      style={{ "--edge-color": dom.color } as React.CSSProperties}
                    />
                    {!reduced && (
                      <circle
                        r="1.15"
                        fill={dom.color}
                        className={isSelected ? "lab-pulse active" : "lab-pulse"}
                      >
                        <animateMotion
                          dur={`${2.6 + idx * 0.35}s`}
                          repeatCount="indefinite"
                          path={`M 50 50 L ${dom.x} ${dom.y}`}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="lab-core-node" aria-hidden="true">
              <Cpu size={20} />
              <span>AI + Full Stack</span>
            </div>

            {DOMAINS.map((dom) => {
              const Icon = dom.icon;
              const isSelected = dom.id === selectedDomain;
              return (
                <button
                  key={dom.id}
                  type="button"
                  className={isSelected ? "lab-domain-node active" : "lab-domain-node"}
                  style={
                    {
                      left: `${dom.x}%`,
                      top: `${dom.y}%`,
                      "--node-color": dom.color,
                    } as React.CSSProperties
                  }
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedDomain(dom.id);
                    const first = TECH_NODES.find((t) => t.domain === dom.id);
                    if (first) setSelectedTech(first.name);
                  }}
                >
                  <Icon size={15} />
                  <span>{dom.short}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile & Keyboard Domain Tabs */}
          <div className="lab-domain-tabs" role="tablist" aria-label="Engineering domains">
            {DOMAINS.map((dom) => {
              const Icon = dom.icon;
              const isSelected = dom.id === selectedDomain;
              return (
                <button
                  key={dom.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={isSelected ? "lab-tab active" : "lab-tab"}
                  onClick={() => {
                    setSelectedDomain(dom.id);
                    const first = TECH_NODES.find((t) => t.domain === dom.id);
                    if (first) setSelectedTech(first.name);
                  }}
                >
                  <Icon size={14} />
                  <span>{dom.short}</span>
                </button>
              );
            })}
          </div>

          <div className="lab-node-picker">
            <span className="eyebrow">
              {DOMAINS.find((d) => d.id === selectedDomain)?.label}
            </span>
            <div className="lab-node-pills">
              {domainNodes.map((node) => {
                const active = node.name === selectedTech;
                return (
                  <button
                    key={node.name}
                    type="button"
                    aria-pressed={active}
                    className={`lab-tech-pill ${node.status} ${active ? "active" : ""}`}
                    onClick={() => setSelectedTech(node.name)}
                  >
                    <i className={`legend-dot ${node.status}`} aria-hidden="true" />
                    <span>{node.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Technology Inspector */}
        <aside className="surface lab-inspector-card" aria-live="polite">
          <div className="lab-inspector-top">
            <span
              className="lab-domain-badge"
              style={{ "--badge-color": activeDomainMeta.color } as React.CSSProperties}
            >
              {activeDomainMeta.label}
            </span>
            <span className={`lab-status-pill ${activeNode.status}`}>
              {activeNode.status === "used" ? "Used in projects" : "Currently learning"}
            </span>
          </div>

          <h3 className="lab-tech-title gradient-text">{activeNode.name}</h3>

          <div className="lab-detail-block">
            <span className="eyebrow">PURPOSE</span>
            <p>{activeNode.purpose}</p>
          </div>

          <div className="lab-detail-block">
            <span className="eyebrow">HOW I USE IT</span>
            <p>{activeNode.usage}</p>
          </div>

          <div className="lab-detail-block">
            <span className="eyebrow">PROJECT CONNECTIONS</span>
            {activeNode.projects.length > 0 ? (
              <div className="lab-project-links">
                {activeNode.projects.map((proj) => (
                  <a key={proj} href="#projects" className="lab-project-link">
                    <Layers size={13} />
                    <span>{proj}</span>
                    <ArrowRight size={13} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="muted">
                Applied in coursework, algorithmic practice, or active self-directed study.
              </p>
            )}
          </div>

          <div className="lab-learning-strip">
            <span className="eyebrow">
              <Sparkles size={12} /> EXPLORING NEXT
            </span>
            <div className="learning-tags">
              {TECH_NODES.filter((t) => t.status === "learning").map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={selectedTech === item.name ? "learning-btn active" : "learning-btn"}
                  onClick={() => handleSelectTech(item.name)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
