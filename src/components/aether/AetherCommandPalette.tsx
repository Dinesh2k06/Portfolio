"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowUpRight, Command, Search, X } from "lucide-react";
import { ALLOWLISTED_ACTIONS, type AetherActionId } from "@/lib/aether/aether-actions";
import styles from "@/app/design-preview/preview.module.css";

type AetherCommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  onExecuteAction: (id: AetherActionId) => void;
};

const PALETTE_COMMANDS: AetherActionId[] = [
  "open-projects",
  "show-bus",
  "show-jobshield",
  "show-energy",
  "show-life-lens",
  "show-sign-language",
  "open-intelligence",
  "launch-bus-sim",
  "open-profile",
  "show-journey",
  "open-telemetry",
  "open-terminal",
  "open-contact",
  "activate-superior",
  "activate-classic",
  "activate-recruiter",
  "open-github",
  "open-linkedin",
  "open-leetcode",
];

export default function AetherCommandPalette({
  open,
  onClose,
  onExecuteAction,
}: AetherCommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PALETTE_COMMANDS.map((id) => ALLOWLISTED_ACTIONS[id]).filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      const timer = window.setTimeout(() => {
        setQuery("");
        setActiveIdx(0);
        dialog.showModal();
      }, 0);
      return () => window.clearTimeout(timer);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + items.length) % items.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = items[activeIdx] ?? items[0];
      if (target) {
        onExecuteAction(target.id);
        onClose();
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.aetherPalette}
      aria-label="AETHER Command Palette"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.paletteSearch}>
        <Search size={18} />
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Type a command (e.g. Show JobShield, Classic Mode, GitHub)…"
          aria-label="Search AETHER commands"
        />
        <button
          type="button"
          className={styles.assistantIconBtn}
          aria-label="Close command palette"
          onClick={onClose}
        >
          <X size={16} />
        </button>
      </div>

      <div className={styles.paletteList}>
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`${styles.paletteItem} ${
              idx === activeIdx ? styles.paletteItemActive : ""
            }`}
            onMouseEnter={() => setActiveIdx(idx)}
            onClick={() => {
              onExecuteAction(item.id);
              onClose();
            }}
          >
            <div>
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </div>
            <ArrowUpRight size={15} />
          </button>
        ))}
        {items.length === 0 && (
          <p className={styles.paletteEmpty}>No matching allowlisted commands.</p>
        )}
      </div>

      <div className={styles.paletteFoot} aria-hidden="true">
        <span>
          <Command size={12} style={{ display: "inline", marginRight: 4 }} />K · ↑↓ navigate · Enter run
        </span>
        <span>Esc close</span>
      </div>
    </dialog>
  );
}
