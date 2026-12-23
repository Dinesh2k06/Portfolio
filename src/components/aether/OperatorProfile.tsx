"use client";

import Image from "next/image";
import { ArrowUpRight, Braces, GraduationCap, Target } from "lucide-react";
import { PROFILE } from "@/data/portfolio-profile";
import { Github, Linkedin } from "@/components/Icons";
import styles from "@/app/design-preview/preview.module.css";

export default function OperatorProfile() {
  return (
    <>
      <div className={styles.aetherConduit} aria-hidden="true">
        <div className={styles.conduitLine} />
        <div className={styles.conduitNode} />
      </div>

      <section id="aether-about" className={styles.archivesSection}>
        <div className={styles.archivesHeader}>
          <div>
            <span className={styles.aetherProtocolTag}>
              <span className={styles.aetherPulseDot} aria-hidden="true" />
              04 / OPERATOR PROFILE
            </span>
            <h2 className={styles.archivesTitle}>
              Identity &amp;{" "}
              <span className={styles.archivesTitleGradient}>Engineering Focus.</span>
            </h2>
          </div>
        </div>

        <div className={styles.operatorGrid}>
          <div className={styles.operatorFrame}>
            <div className={styles.operatorPortraitWrap}>
              <Image
                src="/assets/profile-v2.webp"
                alt={PROFILE.name}
                width={640}
                height={640}
                className={styles.operatorPortraitImg}
              />
            </div>
            <div className={styles.operatorPlate}>
              <div>
                <strong>{PROFILE.name}</strong>
                <span>{PROFILE.title}</span>
              </div>
              <span className={styles.railStatus}>ACTIVE</span>
            </div>
          </div>

          <div className={styles.operatorDetails}>
            <div className={styles.operatorBioCard}>
              <span className={styles.techEyebrow}>BACKGROUND &amp; OBJECTIVE</span>
              <h3>From curiosity to end-to-end engineering.</h3>
              <p>{PROFILE.summary}</p>
              <p>
                My objective is to design practical software systems where machine learning models,
                reliable backend APIs, and clear user interfaces work together cohesively.
              </p>
            </div>

            <div className={styles.operatorMetaGrid}>
              <div className={styles.operatorMetaBox}>
                <span className={styles.techEyebrow}>
                  <GraduationCap size={13} style={{ display: "inline", marginRight: 5 }} />
                  EDUCATION
                </span>
                <strong>{PROFILE.education.degree}</strong>
                <p>
                  {PROFILE.education.institution} · {PROFILE.education.period}
                </p>
                <span className={styles.operatorCgpa}>CGPA: {PROFILE.education.cgpa}</span>
              </div>

              <div className={styles.operatorMetaBox}>
                <span className={styles.techEyebrow}>
                  <Target size={13} style={{ display: "inline", marginRight: 5 }} />
                  INTERESTS
                </span>
                <strong>Applied AI &amp; Full-Stack Systems</strong>
                <p>
                  Predictive ML, explainable NLP, computer vision prototypes, and interactive web
                  engineering.
                </p>
              </div>
            </div>

            <div className={styles.operatorLinksRow}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.aetherBtnSecondary}
              >
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.aetherBtnSecondary}
              >
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.aetherBtnSecondary}
              >
                <Braces size={16} /> LeetCode <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
