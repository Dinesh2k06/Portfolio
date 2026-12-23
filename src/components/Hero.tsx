"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Cpu, GraduationCap, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { Github, Linkedin } from "./Icons";
import { MagneticButton } from "./MotionPrimitives";

const NeuralCanvas = dynamic(() => import("./NeuralCanvas"), { ssr: false });

const nodes = [
  [7, 18], [16, 64], [25, 31], [35, 73], [41, 16], [53, 45],
  [64, 13], [72, 69], [84, 27], [91, 79], [13, 87], [54, 94],
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();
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
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: easeOutExpo },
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

          <motion.h1 {...enter(0.1)}>
            Hi, I’m <span className="name-gradient">Dinesh S.</span>
            <br />
            <span className="hero-secondary">
              Building with
              <br className="desktop-break" />{" "}
              <span className="gradient-text">intelligence.</span>
            </span>
          </motion.h1>

          <motion.p className="hero-description" {...enter(0.18)}>
            I turn data, models and ideas into thoughtful software. Exploring machine learning,
            full-stack systems and practical AI applications.
          </motion.p>

          <motion.div className="hero-actions" {...enter(0.25)}>
            <MagneticButton>
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowRight size={20} />
              </a>
            </MagneticButton>
            <MagneticButton strength={0.18}>
              <a className="button button-secondary" href="#contact">
                Get in touch <ArrowUpRight size={17} />
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div className="social-line" {...enter(0.32)}>
            <a
              href="https://github.com/Dinesh2k06"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <Github size={19} />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/dinesh--s"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={19} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://leetcode.com/u/Dinesh__2006/"
              target="_blank"
              rel="noopener noreferrer"
            >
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
            Scroll to explore
          </a>
          <div className="hero-facts">
            <span>
              <GraduationCap size={18} /> B.Tech AI &amp; DS
            </span>
            <span className="fact-divider" />
            <span>
              <strong>8.34</strong> CGPA
            </span>
            <span className="fact-divider" />
            <span>5 selected projects</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
