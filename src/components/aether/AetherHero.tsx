"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AETHER_CONFIG, type AetherThemeMode } from "@/data/aether-config";
import { usePortfolioMode } from "@/components/PortfolioModeProvider";
import { MagneticButton } from "@/components/MotionPrimitives";
import styles from "@/app/design-preview/preview.module.css";

const EnergyCore = dynamic(() => import("./EnergyCore"), {
  ssr: false,
  loading: () => <div className={styles.energyCoreFallback} aria-hidden="true" />,
});

type AetherHeroProps = {
  armorMode: AetherThemeMode;
  pulseCount: number;
  onCoreClick: () => void;
};

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function AetherHero({
  armorMode,
  pulseCount,
  onCoreClick,
}: AetherHeroProps) {
  const reduced = useReducedMotion();
  const { setMode } = usePortfolioMode();
  const router = useRouter();
  const stageRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const coreScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const coreY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const openRecruiter = () => {
    setMode("recruiter");
    router.push("/");
  };

  const enter = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: easeOutExpo },
        };

  return (
    <section id="aether-home" ref={stageRef} className={styles.aetherHero}>
      {/* Top Bar: Protocol Identity + Secondary Operator Pill */}
      <motion.div className={styles.aetherTopStrip} {...enter(0.05)}>
        <div className={styles.aetherProtocolTag}>
          <span className={styles.aetherPulseDot} aria-hidden="true" />
          <span>
            {AETHER_CONFIG.protocol} / {AETHER_CONFIG.subtitle}
          </span>
        </div>

        <div className={styles.aetherOperatorPill}>
          <div className={styles.aetherOperatorAvatar}>
            <Image
              src="/assets/profile-v2.webp"
              alt={AETHER_CONFIG.developer}
              width={64}
              height={64}
              preload
            />
          </div>
          <div className={styles.aetherOperatorText}>
            <strong>{AETHER_CONFIG.developer}</strong>
            <small>B.Tech AI &amp; DS · {AETHER_CONFIG.cgpa} CGPA</small>
          </div>
        </div>
      </motion.div>

      {/* Center Immersive Sculpture & Dominant Typography */}
      <div className={styles.aetherCenterStage}>
        <motion.div
          style={reduced ? undefined : { scale: coreScale, y: coreY }}
          {...(reduced
            ? {}
            : {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.85, delay: 0.08, ease: easeOutExpo },
              })}
        >
          <EnergyCore
            armorMode={armorMode}
            pulseCount={pulseCount}
            onCoreClick={onCoreClick}
          />
        </motion.div>

        <motion.div className={styles.aetherOverlayCopy} {...enter(0.18)}>
          <h1 className={styles.aetherHeadline}>{AETHER_CONFIG.monogram}</h1>
          <span className={styles.aetherRole}>{AETHER_CONFIG.role}</span>
        </motion.div>
      </div>

      {/* Bottom Action & Telemetry Anchor */}
      <motion.div className={styles.aetherBottomBar} {...enter(0.26)}>
        <div className={styles.aetherStatement}>
          <p>{AETHER_CONFIG.statement}</p>
          <div className={styles.aetherCtas}>
            <MagneticButton>
              <Link href="/#projects" className={styles.aetherBtnPrimary}>
                Explore Projects <ArrowUpRight size={17} />
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.18}>
              <button
                type="button"
                className={styles.aetherBtnSecondary}
                onClick={openRecruiter}
              >
                <Briefcase size={16} /> Recruiter View
              </button>
            </MagneticButton>
          </div>
        </div>

        <div className={styles.aetherMetaRight}>
          <span>{armorMode === "superior" ? "SUPERIOR // TITANIUM" : "CLASSIC // OBSIDIAN"}</span>
          <span className={styles.aetherHint}>Click the Energy Core to emit pulse</span>
        </div>
      </motion.div>
    </section>
  );
}
