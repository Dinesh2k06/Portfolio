"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { PROFILE } from "@/data/portfolio-profile";
import { projects } from "@/components/project-data";
import type { AetherThemeMode } from "@/data/aether-config";
import type { AetherActionId } from "@/lib/aether/aether-actions";
import styles from "@/app/design-preview/preview.module.css";

type Entry = {
  id: number;
  command: string;
  lines: { text: string; tone?: "accent" | "muted" | "warn" }[];
};

const SAFE_COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "experience",
  "github",
  "contact",
  "theme",
  "open projects",
  "open intelligence",
  "open profile",
  "open journey",
  "open telemetry",
  "clear",
];

const QUICK_CHIPS = [
  "help",
  "about",
  "projects",
  "open profile",
  "open telemetry",
  "theme",
  "clear",
];

const INITIAL: Entry[] = [
  {
    id: 1,
    command: "status",
    lines: [
      { text: `${PROFILE.name} — ${PROFILE.title}`, tone: "accent" },
      { text: "AETHER Command Terminal ready. Type 'help' for safe commands.", tone: "muted" },
    ],
  },
];

export default function AetherTerminal({
  armorMode,
  onToggleArmor,
  onExecuteAction,
}: {
  armorMode: AetherThemeMode;
  onToggleArmor: () => void;
  onExecuteAction: (id: AetherActionId) => void;
}) {
  const [entries, setEntries] = useState<Entry[]>(INITIAL);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["status"]);
  const [histIdx, setHistIdx] = useState(-1);
  const nextId = useRef(2);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((prev) => [cmd, ...prev.slice(0, 24)]);
    setHistIdx(-1);

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    let lines: Entry["lines"] = [];

    switch (cmd) {
      case "help":
        lines = [
          { text: "Safe Portfolio Commands:", tone: "accent" },
          { text: "  about | education | experience | skills | projects" },
          { text: "  github | contact | theme | clear" },
          { text: "  open projects | open intelligence | open profile | open journey | open telemetry" },
        ];
        break;
      case "about":
        lines = [
          { text: `${PROFILE.name} — ${PROFILE.title}`, tone: "accent" },
          { text: PROFILE.summary },
        ];
        break;
      case "education":
        lines = [
          { text: PROFILE.education.degree, tone: "accent" },
          { text: `${PROFILE.education.institution} (${PROFILE.education.period}) · CGPA ${PROFILE.education.cgpa}` },
        ];
        break;
      case "experience":
        lines = [
          { text: `${PROFILE.experience.role} — ${PROFILE.experience.organization}`, tone: "accent" },
          { text: `${PROFILE.experience.period}: ${PROFILE.experience.summary}` },
        ];
        break;
      case "skills":
        lines = PROFILE.skills.map((s) => ({
          text: `${s.group}: ${s.items.join(", ")}`,
        }));
        break;
      case "projects":
        lines = projects.map((p, i) => ({
          text: `0${i + 1}. ${p.title} [${p.status}]`,
        }));
        break;
      case "github":
        lines = [
          { text: `GitHub: ${PROFILE.links.github}`, tone: "accent" },
          { text: `LeetCode: ${PROFILE.links.leetcode}` },
        ];
        break;
      case "contact":
        lines = [
          { text: `LinkedIn: ${PROFILE.links.linkedin}`, tone: "accent" },
          { text: `GitHub: ${PROFILE.links.github}` },
        ];
        break;
      case "theme":
        onToggleArmor();
        lines = [
          {
            text: `Switched armor theme to ${armorMode === "superior" ? "Classic" : "Superior"} Mode.`,
            tone: "accent",
          },
        ];
        break;
      case "open projects":
        onExecuteAction("open-projects");
        lines = [{ text: "Navigating to Engineering Archives (#aether-projects).", tone: "accent" }];
        break;
      case "open intelligence":
        onExecuteAction("open-intelligence");
        lines = [{ text: "Navigating to Intelligence Network (#aether-intelligence).", tone: "accent" }];
        break;
      case "open profile":
        onExecuteAction("open-profile");
        lines = [{ text: "Navigating to Operator Profile (#aether-about).", tone: "accent" }];
        break;
      case "open journey":
        onExecuteAction("show-journey");
        lines = [{ text: "Navigating to Engineering Journey (#aether-journey).", tone: "accent" }];
        break;
      case "open telemetry":
        onExecuteAction("open-telemetry");
        lines = [{ text: "Navigating to Live Telemetry (#aether-telemetry).", tone: "accent" }];
        break;
      default:
        lines = [
          {
            text: `Unrecognized command '${cmd}'. Type 'help' for supported portfolio commands.`,
            tone: "warn",
          },
        ];
    }

    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, command: cmd, lines }]);
    window.requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(input);
    setInput("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = SAFE_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  return (
    <section id="aether-terminal" className={styles.archivesSection} style={{ paddingTop: 0 }}>
      <div className={styles.aetherTermCard}>
        <div className={styles.aetherTermChrome}>
          <div className={styles.aetherTermTitle}>
            <TerminalIcon size={15} />
            <span>dinesh@aether: ~/command-terminal</span>
          </div>
          <button
            type="button"
            className={styles.assistantIconBtn}
            onClick={() => setEntries(INITIAL)}
            aria-label="Reset terminal"
            title="Reset terminal"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        <div
          className={styles.aetherTermBody}
          ref={bodyRef}
          onClick={() => inputRef.current?.focus()}
          role="log"
          aria-live="polite"
          aria-label="AETHER simulated terminal output"
        >
          {entries.map((entry) => (
            <div key={entry.id} className={styles.aetherTermEntry}>
              <div className={styles.aetherTermCmd}>
                <span className={styles.aetherTermPrompt}>dinesh@aether:~$</span>
                <span>{entry.command}</span>
              </div>
              {entry.lines.map((line, idx) => (
                <div
                  key={idx}
                  className={`${styles.aetherTermLine} ${
                    line.tone === "accent"
                      ? styles.termAccent
                      : line.tone === "warn"
                        ? styles.termWarn
                        : ""
                  }`}
                >
                  {line.text}
                </div>
              ))}
            </div>
          ))}
        </div>

        <form className={styles.aetherTermForm} onSubmit={onSubmit}>
          <label htmlFor="aether-terminal-input" className={styles.aetherTermPrompt}>
            dinesh@aether:~$
          </label>
          <input
            id="aether-terminal-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a safe command (e.g. help, projects, open profile, theme)…"
            autoComplete="off"
            spellCheck={false}
          />
        </form>

        <div className={styles.aetherTermChips} aria-label="Quick terminal commands">
          {QUICK_CHIPS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                run(c);
                inputRef.current?.focus();
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
