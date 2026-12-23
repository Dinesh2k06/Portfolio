"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Braces,
  Briefcase,
  Cpu,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { Github, Linkedin } from "./Icons";
import { MagneticButton } from "./MotionPrimitives";
import { usePortfolioMode } from "./PortfolioModeProvider";
import { PROFILE } from "@/data/portfolio-profile";

const NeuralCanvas = dynamic(() => import("./NeuralCanvas"), { ssr: false });

const nodes = [
  [7, 18], [16, 64], [25, 31], [35, 73], [41, 16], [53, 45],
  [64, 13], [72, 69], [84, 27], [91, 79], [13, 87], [54, 94],
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();
  const { setMode } = usePortfolioMode();
  const heroRef = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  function onHeroMove(e: PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== "mouse" || !heroRef.current) return;
    const box = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - box.left) / box.width - 0.5) * 2;
    const ny = ((e.clientY - box.top) / box.height - 0.5) * 2;
    heroRef.current.style.setProperty("--hx", nx.toFixed(3));
    heroRef.current.style.setProperty("--hy", ny.toFixed(3));
  }

  function onHeroLeave() {
    heroRef.current?.style.setProperty("--hx", "0");
    heroRef.current?.style.setProperty("--hy", "0");
  }

  function parallax(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse" || !portrait.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const rx = (0.5 - (e.clientY - box.top) / box.height) * 9;
    const ry = ((e.clientX - box.left) / box.width - 0.5) * 11;
    const px = ((e.clientX - box.left) / box.width) * 100;
    const py = ((e.clientY - box.top) / box.height) * 100;
    portrait.current.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    portrait.current.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    portrait.current.style.setProperty("--px", `${px.toFixed(1)}%`);
    portrait.current.style.setProperty("--py", `${py.toFixed(1)}%`);
  }

  const reset = () => {
    portrait.current?.style.setProperty("--rx", "0deg");
    portrait.current?.style.setProperty("--ry", "0deg");
  };

  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: easeOutExpo },
        };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      onPointerMove={onHeroMove}
      onPointerLeave={onHeroLeave}
    >
      <motion.div
        className="hero-effects"
        aria-hidden="true"
        style={reduced ? undefined : { y: bgY }}
      >
        <div className="aurora aurora-one" />
        <div className="aurora aurora-two" />
        <div className="aurora aurora-three" />
        <div className="hero-mouse-glow" />
        <div className="hero-grid" />
        <NeuralCanvas />
        {nodes.map(([x, y], i) => (
          <span
            key={i}
            className="star"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.47}s` }}
          />
        ))}
      </motion.div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.div className="eyebrow intro-label" {...enter(0.02)}>
            <span className="status-dot" /> AI/ML &amp; FULL STACK DEVELOPER
          </motion.div>

          <motion.div className="hero-display-stack" {...enter(0.09)}>
            <span className="hero-oversized name-gradient">{PROFILE.monogram}</span>
            <h1 className="hero-beyond">
              {PROFILE.tagline}
              <span className="hero-beyond-dot">.</span>
            </h1>
          </motion.div>

          <motion.p className="hero-description" {...enter(0.18)}>
            I’m <strong>{PROFILE.name}</strong> — turning data, models, and ideas into thoughtful
            full-stack software. An interactive exhibition of machine learning prototypes, system
            architecture, and creative engineering.
          </motion.p>

          <motion.div className="hero-actions" {...enter(0.25)}>
            <MagneticButton>
              <a className="button button-primary" href="#projects">
                Explore exhibits <ArrowRight size={20} />
              </a>
            </MagneticButton>
            <MagneticButton strength={0.18}>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setMode("recruiter")}
              >
                <Briefcase size={17} /> Recruiter view
              </button>
            </MagneticButton>
          </motion.div>

          <motion.div className="social-line" {...enter(0.32)}>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={19} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={19} />
              <span>LinkedIn</span>
            </a>
            <a href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer">
              <Braces size={19} />
              <span>LeetCode</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          onPointerMove={parallax}
          onPointerLeave={reset}
          {...(reduced
            ? {}
            : {
                initial: { opacity: 0, scale: 0.96, y: 20 },
                animate: { opacity: 1, scale: 1, y: 0 },
                transition: { duration: 0.75, delay: 0.14, ease: easeOutExpo },
              })}
        >
          <div className="portrait-stage" ref={portrait}>
            <div className="orbit orbit-outer" />
            <div className="orbit orbit-inner" />
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <div className="portrait-rim" aria-hidden="true" />
              <div className="portrait-sheen" aria-hidden="true" />
              <div className="portrait-image">
                <Image
                  src="/assets/profile-v2.webp"
                  alt="Dinesh S"
                  width={1254}
                  height={1254}
                  sizes="(max-width: 720px) 85vw, 420px"
                  preload
                />
              </div>
              <div className="portrait-caption">
                <span>
                  <span className="status-dot" /> DINESH S
                </span>
                <span>AI &amp; DATA SCIENCE</span>
              </div>
            </div>
            <div className="float-chip float-top">
              <span className="chip-icon cyan">
                <Cpu size={20} />
              </span>
              <span>
                <strong>Machine learning</strong>
                <small>Models &amp; data</small>
              </span>
            </div>
            <div className="float-chip float-bottom">
              <span className="chip-icon violet">
                <Sparkles size={20} />
              </span>
              <span>
                <strong>Full-stack systems</strong>
                <small>Intelligent applications</small>
              </span>
            </div>
            <div className="float-dot" />
          </div>
        </motion.div>

        <motion.div className="hero-bottom" {...enter(0.36)}>
          <a href="#projects" className="explore-link">
            <span className="scroll-circle">
              <ArrowDown size={17} />
            </span>{" "}
            Enter the exhibition
          </a>
          <div className="hero-facts">
            <span>
              <GraduationCap size={18} /> B.Tech AI &amp; DS
            </span>
            <span className="fact-divider" />
            <span>
              <strong>{PROFILE.education.cgpa}</strong> CGPA
            </span>
            <span className="fact-divider" />
            <span>5 digital exhibits</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
