"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Command,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { usePortfolioMode } from "./PortfolioModeProvider";

const experienceNav = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Exhibits" },
  { id: "playground", label: "Intelligence" },
  { id: "skills", label: "Lab" },
  { id: "about", label: "Journey" },
  { id: "activity", label: "Telemetry" },
  { id: "contact", label: "Contact" },
];

const recruiterNav = [
  { id: "recruiter-overview", label: "Overview" },
  { id: "recruiter-projects", label: "Projects" },
  { id: "recruiter-skills", label: "Skills" },
  { id: "activity", label: "Activity" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { mode, setMode } = usePortfolioMode();
  const reduced = useReducedMotion();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [paletteIndex, setPaletteIndex] = useState(0);
  const palette = useRef<HTMLDialogElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  const nav = mode === "experience" ? experienceNav : recruiterNav;

  const filteredNav = useMemo(
    () => nav.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
    [nav, query]
  );

  useEffect(() => {
    let frame = 0;
    const readScroll = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
      const section = [...nav]
        .reverse()
        .find(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 145);
      setActive(section?.id ?? nav[0].id);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(readScroll);
    };
    readScroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(frame);
    };
  }, [nav]);

  useEffect(() => {
    const keys = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (palette.current?.open) palette.current.close();
        else {
          setQuery("");
          setPaletteIndex(0);
          palette.current?.showModal();
        }
      } else if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [mobileOpen]);

  const openPalette = () => {
    setQuery("");
    setPaletteIndex(0);
    palette.current?.showModal();
  };

  const onPaletteKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (!filteredNav.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setPaletteIndex((i) => (i + 1) % filteredNav.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setPaletteIndex((i) => (i - 1 + filteredNav.length) % filteredNav.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredNav[paletteIndex] ?? filteredNav[0];
      if (target) {
        palette.current?.close();
        document.getElementById(target.id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    }
  };

  const switchMode = (nextMode: "experience" | "recruiter") => {
    setMode(nextMode);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="scroll-progress" ref={bar} aria-hidden="true" />
      <a className="skip-link" href={`#${nav[1]?.id ?? "projects"}`}>
        Skip to content
      </a>
      <header className="header">
        <nav className={`nav-shell${scrolled ? " scrolled" : ""}`} aria-label="Main navigation">
          <a
            href={`#${nav[0].id}`}
            className="wordmark"
            onClick={() => setMobileOpen(false)}
            aria-label="Dinesh home"
          >
            <span className="brand-icon" aria-hidden="true">
              D<span>.</span>
            </span>
            <span className="brand-label">
              dinesh<span className="muted">.dev</span>
            </span>
          </a>

          <div className="nav-links">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {isActive &&
                    (reduced ? (
                      <span className="nav-active-pill" aria-hidden="true" />
                    ) : (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-active-pill"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ))}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="nav-actions">
            <div className="mode-switch" role="group" aria-label="Portfolio exploration mode">
              <button
                type="button"
                aria-pressed={mode === "experience"}
                className={mode === "experience" ? "mode-btn active" : "mode-btn"}
                onClick={() => switchMode("experience")}
                title="Immersive Experience Mode"
              >
                <Sparkles size={13} />
                <span>Experience</span>
              </button>
              <button
                type="button"
                aria-pressed={mode === "recruiter"}
                className={mode === "recruiter" ? "mode-btn active" : "mode-btn"}
                onClick={() => switchMode("recruiter")}
                title="Fast Recruiter Mode"
              >
                <Briefcase size={13} />
                <span>Recruiter</span>
              </button>
            </div>

            <button
              type="button"
              className="icon-button command-trigger"
              onClick={openPalette}
              aria-label="Open quick navigation"
              title="Quick navigation (Ctrl or Cmd + K)"
            >
              <Command size={17} />
              <span>K</span>
            </button>
            <button
              type="button"
              className="icon-button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              type="button"
              className="icon-button mobile-menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-links"
              id="mobile-navigation"
              initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-mode-row" role="group" aria-label="Switch mode">
                <button
                  type="button"
                  aria-pressed={mode === "experience"}
                  className={mode === "experience" ? "mode-btn active" : "mode-btn"}
                  onClick={() => switchMode("experience")}
                >
                  <Sparkles size={13} /> Experience Mode
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "recruiter"}
                  className={mode === "recruiter" ? "mode-btn active" : "mode-btn"}
                  onClick={() => switchMode("recruiter")}
                >
                  <Briefcase size={13} /> Recruiter Mode
                </button>
              </div>
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <dialog
        ref={palette}
        className="palette"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        aria-label="Quick navigation"
      >
        <div className="palette-search">
          <Search size={21} />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPaletteIndex(0);
            }}
            onKeyDown={onPaletteKeyDown}
            placeholder="Jump to a section…"
            aria-label="Search sections"
          />
          <button
            type="button"
            className="icon-button"
            aria-label="Close navigation"
            onClick={() => palette.current?.close()}
          >
            <X size={19} />
          </button>
        </div>
        <div className="palette-list">
          {filteredNav.map((item, idx) => (
            <a
              href={`#${item.id}`}
              key={item.id}
              className={idx === paletteIndex ? "palette-active" : undefined}
              onMouseEnter={() => setPaletteIndex(idx)}
              onClick={() => palette.current?.close()}
            >
              {item.label}
              <ArrowUpRight size={18} />
            </a>
          ))}
          {!filteredNav.length && <p className="muted">No matching sections.</p>}
        </div>
        <div className="palette-footer" aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigate · <kbd>Enter</kbd> jump
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
        </div>
      </dialog>
    </>
  );
}
