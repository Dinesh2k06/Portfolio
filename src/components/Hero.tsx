"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Braces, Briefcase } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { Github, Linkedin } from "./Icons";
import { MagneticButton } from "./MotionPrimitives";
import { usePortfolioMode } from "./PortfolioModeProvider";
import { PROFILE } from "@/data/portfolio-profile";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduced = useReducedMotion();
  const { setMode } = usePortfolioMode();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const titleShift = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const portraitShift = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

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

  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: easeOutExpo },
        };

  return (
    <section
      id="home"
      ref={heroRef}
      className="editorial-hero"
      onPointerMove={onHeroMove}
      onPointerLeave={onHeroLeave}
    >
      {/* Interactive Swiss Graphic Layer */}
      <div className="editorial-shapes" aria-hidden="true">
        <div className="editorial-grid-lines" />
        <div className="shape-disc" />
        <div className="shape-lime-bar" />
        <div className="shape-reticle">
          <span />
          <span />
        </div>
      </div>

      <div className="container editorial-hero-inner">
        {/* Top Swiss Meta Strip */}
        <motion.div className="editorial-meta-bar" {...enter(0.02)}>
          <span className="editorial-tag">
            <span className="status-dot" /> 00 / BEYOND THE ALGORITHM
          </span>
          <span className="editorial-role">{PROFILE.title.toUpperCase()}</span>
          <span className="editorial-edu">
            {PROFILE.education.cgpa} CGPA · B.TECH AI &amp; DS
          </span>
        </motion.div>

        {/* Center Monumental Stage: Oversized DINESH + Integrated Portrait */}
        <div className="editorial-stage">
          <motion.div
            className="editorial-wordmark-wrap"
            style={reduced ? undefined : { x: titleShift }}
            {...(reduced
              ? {}
              : {
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.8, delay: 0.08, ease: easeOutExpo },
                })}
          >
            <h1 className="editorial-monument">
              <span className="monument-line">
                <span className="monument-solid">DI</span>
                <span className="monument-gradient">NESH</span>
              </span>
              <span className="monument-subline">
                BEYOND THE <em>ALGORITHM</em>
              </span>
            </h1>
          </motion.div>

          <motion.div
            className="editorial-portrait-mask"
            style={reduced ? undefined : { y: portraitShift }}
            {...(reduced
              ? {}
              : {
                  initial: { opacity: 0, clipPath: "inset(18% 0% 0% 0%)" },
                  animate: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
                  transition: { duration: 0.9, delay: 0.16, ease: easeOutExpo },
                })}
          >
            <Image
              src="/assets/profile-v2.webp"
              alt="Dinesh S"
              width={1254}
              height={1254}
              sizes="(max-width: 780px) 78vw, 380px"
              preload
            />
            <div className="editorial-portrait-index" aria-hidden="true">
              <span>FIG. 01</span>
              <span>DINESH S</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Asymmetric Editorial Band */}
        <motion.div className="editorial-bottom" {...enter(0.26)}>
          <div className="editorial-statement">
            <p>
              <strong>{PROFILE.name}</strong> — engineering intelligent software where machine
              learning meets tactile, human-centered interfaces.
            </p>
            <div className="editorial-cta-row">
              <MagneticButton>
                <a className="button button-primary" href="#projects">
                  Explore exhibits <ArrowUpRight size={17} />
                </a>
              </MagneticButton>
              <MagneticButton strength={0.18}>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => setMode("recruiter")}
                >
                  <Briefcase size={16} /> Recruiter mode
                </button>
              </MagneticButton>
              <div className="editorial-socials">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                </a>
                <a href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer">
                  <Braces size={17} />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>

          <a href="#projects" className="editorial-scroll-cue">
            <span>SCROLL TO ENTER</span>
            <span className="editorial-scroll-pill">
              <ArrowDown size={16} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
