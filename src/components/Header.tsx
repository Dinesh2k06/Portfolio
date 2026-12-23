"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowUpRight, Command, Menu, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { usePortfolioMode } from "./PortfolioModeProvider";

const experienceNav = [
  { id: "home", label: "Studio" },
  { id: "projects", label: "Exhibits" },
  { id: "playground", label: "Canvas" },
  { id: "skills", label: "Lab" },
  { id: "about", label: "Journey" },
  { id: "activity", label: "Stats" },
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

      <header className={`studio-header${scrolled ? " scrolled" : ""}`}>
        <nav className="studio-nav container" aria-label="Main navigation">
          <a
            href={`#${nav[0].id}`}
            className="studio-brand"
            onClick={() => setMobileOpen(false)}
            aria-label="Dinesh Studio Home"
          >
            <span className="studio-mark" aria-hidden="true" />
            <span>DINESH</span>
            <span className="studio-mark-sub">/ STUDIO</span>
          </a>

          <div className="studio-links">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span>{item.label}</span>
                  {isActive &&
                    (reduced ? (
                      <span className="studio-active-line" aria-hidden="true" />
                    ) : (
                      <motion.span
                        layoutId="studio-active-line"
                        className="studio-active-line"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ))}
                </a>
              );
            })}
          </div>

          <div className="studio-actions">
            <div className="studio-mode-switch" role="group" aria-label="Portfolio exploration mode">
              <button
                type="button"
                aria-pressed={mode === "experience"}
                className={mode === "experience" ? "studio-mode-btn active" : "studio-mode-btn"}
                onClick={() => switchMode("experience")}
              >
                Experience
              </button>
              <button
                type="button"
                aria-pressed={mode === "recruiter"}
                className={mode === "recruiter" ? "studio-mode-btn active" : "studio-mode-btn"}
                onClick={() => switchMode("recruiter")}
              >
                Recruiter
              </button>
            </div>

            <button
              type="button"
              className="studio-icon-btn command-trigger"
              onClick={openPalette}
              aria-label="Open quick navigation"
              title="Quick navigation (Ctrl or Cmd + K)"
            >
              <Command size={15} />
              <span>K</span>
            </button>

            <button
              type="button"
              className="studio-icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to warm ivory theme" : "Switch to carbon dark theme"}
              title={theme === "dark" ? "Warm Ivory Light" : "Carbon Dark"}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className="studio-icon-btn mobile-menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="studio-mobile-drawer container"
              id="mobile-navigation"
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-mode-row" role="group" aria-label="Switch exploration mode">
                <button
                  type="button"
                  aria-pressed={mode === "experience"}
                  className={mode === "experience" ? "studio-mode-btn active" : "studio-mode-btn"}
                  onClick={() => switchMode("experience")}
                >
                  Experience Mode
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "recruiter"}
                  className={mode === "recruiter" ? "studio-mode-btn active" : "studio-mode-btn"}
                  onClick={() => switchMode("recruiter")}
                >
                  Recruiter Mode
                </button>
              </div>
              <div className="studio-mobile-links">
                {nav.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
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
