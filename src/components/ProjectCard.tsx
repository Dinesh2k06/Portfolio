"use client";

import { useRef, useState, type PointerEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Bus,
  Camera,
  CircleCheck,
  Code,
  FileSearch,
  Fingerprint,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "./project-data";

const filters = ["All projects", "AI / ML", "Full stack", "Data"];
const projectIcon = { bus: Bus, job: ShieldCheck, energy: Zap, life: Activity, sign: Camera };

function Preview({ project }: { project: Project }) {
  const Icon = projectIcon[project.id as keyof typeof projectIcon];
  return (
    <div
      className={`project-preview preview-${project.id}`}
      aria-label={`Concept illustration of ${project.title}`}
    >
      <div className="preview-mesh" />
      <span className="preview-tag">CONCEPT VISUAL</span>
      {project.id === "bus" ? (
        <div className="bus-mock">
          <div className="mock-toolbar">
            <span>
              <Bus size={15} /> Route overview
            </span>
            <span className="mock-status">Simulated GPS</span>
          </div>
          <div className="map-demo" aria-hidden="true">
            <div className="map-street street-a" />
            <div className="map-street street-b" />
            <div className="map-street street-c" />
            <div className="route-l route-first" />
            <div className="route-l route-second" />
            <div className="route-l route-third" />
            <span className="route-node n1" />
            <span className="route-node n2" />
            <span className="route-node n3" />
            <span className="route-node n4" />
            <span className="route-node n5" />
            <span className="map-bus">
              <Bus size={15} />
            </span>
            <span className="map-label">Stop 03</span>
          </div>
          <div className="mock-bottom">
            <span>
              <small>ETA prediction</small>
              <strong>Next stop</strong>
            </span>
            <span className="mock-pulse">
              <span /> Live simulation
            </span>
          </div>
        </div>
      ) : project.id === "job" ? (
        <div className="scanner-mock">
          <div className="mock-toolbar">
            <span>
              <FileSearch size={16} /> Listing analysis
            </span>
            <ShieldCheck size={15} />
          </div>
          <div className="scan-content">
            <div className="scan-line long" />
            <div className="scan-line" />
            <div className="scan-line suspicious" />
            <div className="scan-line short" />
            <div className="scan-line long" />
          </div>
          <div className="scan-result">
            <Fingerprint size={24} />
            <div>
              <strong>Explainable risk signals</strong>
              <small>Text classification pipeline</small>
            </div>
          </div>
        </div>
      ) : project.id === "energy" ? (
        <div className="energy-mock">
          <div className="mock-toolbar">
            <span>
              <Zap size={16} /> Energy overview
            </span>
            <span>Sample data</span>
          </div>
          <div className="energy-bars" aria-hidden="true">
            {[34, 67, 48, 84, 62, 92, 54, 73, 39, 65, 48, 30].map((height, i) => (
              <span key={i} style={{ height: `${height}%`, animationDelay: `${i * 0.08}s` }} />
            ))}
          </div>
          <div className="mock-bottom">
            <span>Equipment usage</span>
            <span className="mock-status">Recommendations</span>
          </div>
        </div>
      ) : project.id === "life" ? (
        <div className="life-mock">
          <div className="phone-top" />
          <div className="mock-toolbar">
            <span>
              <Activity size={15} /> Life Lens
            </span>
          </div>
          <div className="life-lines">
            <span />
            <span />
            <span />
          </div>
          <div className="life-chat">
            <CircleCheck size={15} /> AI-assisted information
          </div>
          <div className="life-lines thin">
            <span />
            <span />
          </div>
        </div>
      ) : (
        <div className="vision-mock">
          <div className="mock-toolbar">
            <span>
              <Camera size={15} /> Gesture input
            </span>
            <span>Prototype</span>
          </div>
          <div className="vision-target">
            <span className="vision-corner c1" />
            <span className="vision-corner c2" />
            <span className="vision-corner c3" />
            <span className="vision-corner c4" />
            <Fingerprint size={65} strokeWidth={1} />
          </div>
          <div className="mock-bottom">
            <span>Frame → classifier</span>
            <span className="mock-status">Text output</span>
          </div>
        </div>
      )}
      <Icon className="preview-watermark" size={160} strokeWidth={0.7} aria-hidden="true" />
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All projects");
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const pending = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const results = projects.filter((p) => filter === "All projects" || p.filters.includes(filter));

  function open(project: Project, trigger: HTMLElement) {
    pending.current = trigger;
    setSelected(project);
    setActiveStep(0);
    dialog.current?.showModal();
  }

  function onCardMove(e: PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty("--prx", `${((0.5 - y) * 3.5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--pry", `${((x - 0.5) * 4.5).toFixed(2)}deg`);
  }

  function onCardLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.setProperty("--prx", "0deg");
    e.currentTarget.style.setProperty("--pry", "0deg");
  }

  const selectedIndex = selected
    ? projects.findIndex((p) => p.id === selected.id) + 1
    : 1;

  return (
    <>
      <div className="work-heading">
        <div>
          <p className="eyebrow section-label">
            <span /> 01 / DIGITAL EXHIBITS
          </p>
          <h2 className="section-title">
            Project <span className="gradient-text">Universe.</span>
          </h2>
          <p className="section-lead">
            Five engineering exhibits exploring machine learning, computer vision, and full-stack
            interfaces. All visual previews are explicitly labeled as concepts.
          </p>
        </div>
        <div className="filters" aria-label="Filter projects">
          {filters.map((item) => {
            const active = filter === item;
            return (
              <button
                type="button"
                key={item}
                aria-pressed={active}
                onClick={() => setFilter(item)}
              >
                {active &&
                  (reduced ? (
                    <span className="filter-pill" aria-hidden="true" />
                  ) : (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-pill"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  ))}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div className="project-grid" layout={!reduced}>
        <AnimatePresence mode="popLayout" initial={false}>
          {results.map((project) => {
            const num = String(projects.findIndex((p) => p.id === project.id) + 1).padStart(
              2,
              "0"
            );
            return (
              <motion.article
                key={project.id}
                layout={!reduced}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                className={`project-card exhibit-card accent-${project.accent} ${
                  project.id === "bus" && filter === "All projects" ? "exhibit-flagship" : "exhibit-standard"
                }`}
                onPointerMove={onCardMove}
                onPointerLeave={onCardLeave}
              >
                <Preview project={project} />
                <div className="project-content">
                  <div className="project-meta">
                    <span className="project-meta-left">
                      <span className="project-number">{num}</span>
                      <span>{project.category}</span>
                    </span>
                    <span className="project-status">
                      <span />
                      {project.status}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.id === "bus" && filter === "All projects" && (
                    <p className="exhibit-arch-note">
                      <strong>Architecture:</strong> {project.architecture}
                    </p>
                  )}
                  <div className="tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-footer">
                    <button
                      type="button"
                      className="case-link"
                      onClick={(event) => open(project, event.currentTarget)}
                    >
                      Explore case study <ArrowRight size={17} />
                    </button>
                    {project.source && (
                      <a
                        className="project-source"
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Source code for ${project.title}`}
                      >
                        <Code size={18} />
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <p className="project-count" role="status">
        {results.length} of {projects.length} projects · Concept visuals, not production screenshots.
      </p>

      <dialog
        className={`project-dialog ${selected ? `accent-${selected.accent}` : ""}`}
        ref={dialog}
        aria-labelledby="project-dialog-title"
        onClose={() => {
          setSelected(null);
          pending.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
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
            <p className="eyebrow">
              {String(selectedIndex).padStart(2, "0")} · {selected.category}
            </p>
            <h2 id="project-dialog-title">{selected.title}</h2>
            <p className="dialog-intro">{selected.description}</p>
            <Preview project={selected} />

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
              <h3>Interactive Data Flow (Click a stage)</h3>
              <div className="flow-diagram" aria-label="Interactive conceptual data flow">
                {selected.steps.map((step, i) => (
                  <div key={step.label} className="flow-item">
                    <button
                      type="button"
                      className={activeStep === i ? "flow-step-btn active" : "flow-step-btn"}
                      aria-pressed={activeStep === i}
                      onClick={() => setActiveStep(i)}
                    >
                      <small className="flow-step-num">0{i + 1}</small>
                      <span>{step.label}</span>
                    </button>
                    {i < selected.steps.length - 1 && (
                      <span className="flow-connector" aria-hidden="true">
                        <ArrowRight size={16} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
              {selected.steps[activeStep] && (
                <div className="flow-detail-box" role="status" aria-live="polite">
                  <strong>
                    Stage 0{activeStep + 1} · {selected.steps[activeStep].label}:
                  </strong>{" "}
                  <span>{selected.steps[activeStep].detail}</span>
                </div>
              )}
            </div>

            <div className="case-section">
              <h3>Technical Challenges</h3>
              <p>{selected.challenges}</p>
            </div>

            <div className="case-section">
              <h3>Next Steps</h3>
              <p>{selected.next}</p>
            </div>

            <div className="tags">
              {selected.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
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
    </>
  );
}
