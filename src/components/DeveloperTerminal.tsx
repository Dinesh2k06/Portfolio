"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Terminal as TerminalIcon, RotateCcw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { projects } from "./project-data";

type TerminalEntry = {
  id: number;
  command: string;
  lines: { text: string; tone?: "accent" | "muted" | "success" | "warn"; href?: string }[];
};

const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "experience",
  "github",
  "contact",
  "theme",
  "clear",
] as const;

const QUICK_COMMANDS = ["help", "about", "projects", "skills", "education", "theme", "clear"];

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    command: "whoami",
    lines: [
      { text: "Dinesh S — AI/ML & Full Stack Developer", tone: "accent" },
      { text: "B.Tech AI & Data Science (2024–2028) · CGPA 8.34", tone: "muted" },
      { text: "Type 'help' or click a command below to explore.", tone: "muted" },
    ],
  },
];

export default function DeveloperTerminal() {
  const { theme, toggleTheme } = useTheme();
  const reduced = useReducedMotion();
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextId = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    window.requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    });
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    let lines: TerminalEntry["lines"] = [];

    switch (cmd) {
      case "help":
        lines = [
          { text: "Available commands:", tone: "accent" },
          { text: "  about       — Background and engineering focus" },
          { text: "  skills      — Languages, AI/ML, Full-stack & Data tools" },
          { text: "  projects    — 5 selected projects & current status" },
          { text: "  education   — Degree, institution & CGPA" },
          { text: "  experience  — Verified internship experience" },
          { text: "  github      — GitHub & LeetCode profile links" },
          { text: "  contact     — Connect via LinkedIn or GitHub" },
          { text: "  theme       — Toggle dark / light theme" },
          { text: "  clear       — Clear terminal output" },
        ];
        break;
      case "whoami":
      case "about":
        lines = [
          { text: "Dinesh S — AI/ML & Full Stack Developer", tone: "accent" },
          {
            text: "Third-year B.Tech Artificial Intelligence & Data Science student focused on combining machine learning with clear, practical user interfaces.",
          },
          { text: 'Direction: "learn -> build -> improve"', tone: "success" },
        ];
        break;
      case "skills":
        lines = [
          { text: "Core Tech Stack:", tone: "accent" },
          { text: "  Languages     : Python, Java, C, TypeScript, SQL, HTML / CSS" },
          { text: "  AI / ML       : Scikit-learn, TensorFlow, Keras, LightGBM, OpenCV, Pandas, NumPy" },
          { text: "  Full Stack    : React, Next.js, FastAPI, Tailwind CSS, FlutterFlow" },
          { text: "  Data & Infra  : PostgreSQL, MySQL, Firebase, Docker, Git, GitHub, Redis" },
          { text: "  Exploring     : Generative AI, LangChain, LangGraph, RAG, AI agents, Azure AI", tone: "muted" },
        ];
        break;
      case "projects":
        lines = [
          { text: `Selected Projects (${projects.length}):`, tone: "accent" },
          ...projects.map((p, i) => ({
            text: `  0${i + 1}. ${p.title} [${p.status}] — ${p.tech.slice(0, 3).join(", ")}`,
          })),
          { text: "Scroll to #projects to inspect case studies.", tone: "muted", href: "#projects" },
        ];
        break;
      case "education":
        lines = [
          { text: "B.Tech — Artificial Intelligence & Data Science", tone: "accent" },
          { text: "  Institution : SNS College of Technology" },
          { text: "  Timeline    : 2024–2028 · Pursuing" },
          { text: "  CGPA        : 8.34", tone: "success" },
        ];
        break;
      case "experience":
        lines = [
          { text: "Data & Web Intern — Ravenan Technologies", tone: "accent" },
          { text: "  Duration : Jun–Jul 2025" },
          { text: "  Focus    : Product datasets, reporting, web data collection & automation." },
        ];
        break;
      case "github":
        lines = [
          { text: "GitHub  : https://github.com/Dinesh2k06", tone: "accent", href: "https://github.com/Dinesh2k06" },
          { text: "LeetCode: https://leetcode.com/u/Dinesh__2006/", href: "https://leetcode.com/u/Dinesh__2006/" },
        ];
        break;
      case "contact":
        lines = [
          { text: "Connect with Dinesh S:", tone: "accent" },
          { text: "  LinkedIn : https://linkedin.com/in/dinesh--s", href: "https://linkedin.com/in/dinesh--s" },
          { text: "  GitHub   : https://github.com/Dinesh2k06", href: "https://github.com/Dinesh2k06" },
        ];
        break;
      case "theme": {
        const nextTheme = theme === "dark" ? "light" : "dark";
        toggleTheme();
        lines = [{ text: `Switched theme to ${nextTheme} mode.`, tone: "success" }];
        break;
      }
      case "neural":
        lines = [
          { text: "[neural-field] Active: cyan · blue · violet · pink spectrum calibrated.", tone: "success" },
          { text: "Move your cursor across the hero canvas to interact with nodes.", tone: "muted" },
        ];
        break;
      default:
        lines = [
          {
            text: `Command not found: '${cmd}'. Type 'help' to list available commands.`,
            tone: "warn",
          },
        ];
    }

    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, command: cmd, lines }]);
    scrollToBottom();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <div className="terminal-shell surface">
      <div className="terminal-chrome">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
        </div>
        <div className="terminal-title">
          <TerminalIcon size={14} />
          <span>dinesh@ai-lab: ~/portfolio</span>
        </div>
        <button
          type="button"
          className="terminal-reset"
          onClick={() => setEntries(INITIAL_ENTRIES)}
          aria-label="Reset terminal"
          title="Reset terminal"
        >
          <RotateCcw size={14} />
        </button>
      </div>

      <div
        className="terminal-body"
        ref={bodyRef}
        onClick={() => inputRef.current?.focus()}
        role="log"
        aria-live="polite"
        aria-label="Interactive portfolio terminal output"
      >
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            className="terminal-entry"
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.22 }}
          >
            <div className="terminal-cmd-line">
              <span className="terminal-prompt">dinesh@ai-lab:~$</span>
              <span>{entry.command}</span>
            </div>
            <div className="terminal-output">
              {entry.lines.map((line, i) =>
                line.href ? (
                  <a
                    key={i}
                    href={line.href}
                    target={line.href.startsWith("http") ? "_blank" : undefined}
                    rel={line.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`terminal-line tone-${line.tone ?? "default"} terminal-link`}
                  >
                    {line.text}
                  </a>
                ) : (
                  <div key={i} className={`terminal-line tone-${line.tone ?? "default"}`}>
                    {line.text}
                  </div>
                )
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <form className="terminal-input-row" onSubmit={onSubmit}>
        <label htmlFor="portfolio-terminal-input" className="terminal-prompt">
          dinesh@ai-lab:~$
        </label>
        <input
          id="portfolio-terminal-input"
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type a command (e.g. help, projects, skills, theme)…"
          autoComplete="off"
          spellCheck={false}
        />
      </form>

      <div className="terminal-chips" aria-label="Quick terminal commands">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => {
              runCommand(cmd);
              inputRef.current?.focus();
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
