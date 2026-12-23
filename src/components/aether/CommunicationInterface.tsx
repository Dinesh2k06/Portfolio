"use client";

import { ArrowUp, ArrowUpRight, Braces, Radio } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio-profile";
import { MagneticButton } from "@/components/MotionPrimitives";
import styles from "@/app/design-preview/preview.module.css";

export default function CommunicationInterface() {
  return (
    <>
      <div className={styles.aetherConduit} aria-hidden="true">
        <div className={styles.conduitLine} />
        <div className={styles.conduitNode} />
      </div>

      <section id="aether-contact" className={styles.archivesSection}>
        <div className={styles.commPanel}>
          <div className={styles.commBeacon} aria-hidden="true">
            <span className={styles.commRing1} />
            <span className={styles.commRing2} />
            <Radio size={24} />
          </div>

          <div className={styles.commCopy}>
            <span className={styles.aetherProtocolTag}>
              <span className={styles.aetherPulseDot} aria-hidden="true" />
              07 / COMMUNICATION INTERFACE
            </span>
            <h2 className={styles.archivesTitle} style={{ marginTop: 14 }}>
              Let’s build something{" "}
              <span className={styles.archivesTitleGradient}>meaningful.</span>
            </h2>
            <p className={styles.archivesLead}>
              Open to connecting about AI/ML, full-stack software engineering, projects, and
              learning opportunities through verified public channels.
            </p>

            <div className={styles.aetherCtas} style={{ marginTop: 22 }}>
              <MagneticButton>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.aetherBtnPrimary}
                >
                  <Linkedin size={18} /> Connect on LinkedIn <ArrowUpRight size={15} />
                </a>
              </MagneticButton>
              <MagneticButton strength={0.18}>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.aetherBtnSecondary}
                >
                  <Github size={18} /> GitHub <ArrowUpRight size={15} />
                </a>
              </MagneticButton>
              <MagneticButton strength={0.18}>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.aetherBtnSecondary}
                >
                  <Braces size={18} /> LeetCode <ArrowUpRight size={15} />
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>

        <footer className={styles.aetherFooter}>
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · AETHER Protocol
          </span>
          <a href="#aether-home" className={styles.aetherBackTop}>
            Back to top <ArrowUp size={15} />
          </a>
        </footer>
      </section>
    </>
  );
}
