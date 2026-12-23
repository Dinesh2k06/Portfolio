"use client";

import dynamic from "next/dynamic";
import TechnologyCore from "./TechnologyCore";
import EcosystemExplorer from "./EcosystemExplorer";
import styles from "@/app/design-preview/preview.module.css";

const AetherAILab = dynamic(() => import("./AetherAILab"), { ssr: false });

export default function IntelligenceNetwork() {
  return (
    <>
      <div className={styles.aetherConduit} aria-hidden="true">
        <div className={styles.conduitLine} />
        <div className={styles.conduitNode} />
      </div>

      <section id="aether-intelligence" className={styles.archivesSection}>
        <div className={styles.archivesHeader}>
          <div>
            <span className={styles.aetherProtocolTag}>
              <span className={styles.aetherPulseDot} aria-hidden="true" />
              03 / INTELLIGENCE NETWORK
            </span>
            <h2 className={styles.archivesTitle}>
              Connected{" "}
              <span className={styles.archivesTitleGradient}>Engineering Ecosystem.</span>
            </h2>
            <p className={styles.archivesLead}>
              Explore verified technologies across six domains, interact with synthetic AI/ML
              simulations, and trace how full-stack systems communicate.
            </p>
          </div>
        </div>

        <div className={styles.intelNetworkStack}>
          <TechnologyCore />
          <AetherAILab />
          <EcosystemExplorer />
        </div>
      </section>
    </>
  );
}
