"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAetherTheme } from "@/hooks/useAetherTheme";
import { useAetherAudio } from "@/hooks/useAetherAudio";
import { usePortfolioMode } from "@/components/PortfolioModeProvider";
import { AETHER_CONFIG } from "@/data/aether-config";
import type { AetherActionId } from "@/lib/aether/aether-actions";
import InitializationSequence from "./InitializationSequence";
import AetherNavigation from "./AetherNavigation";
import AetherHero from "./AetherHero";
import EngineeringArchives from "./EngineeringArchives";
import AetherAssistant from "./AetherAssistant";
import styles from "@/app/design-preview/preview.module.css";

const IntelligenceNetwork = dynamic(() => import("./IntelligenceNetwork"));
const OperatorProfile = dynamic(() => import("./OperatorProfile"));
const AetherJourney = dynamic(() => import("./AetherJourney"));
const LiveTelemetry = dynamic(() => import("./LiveTelemetry"));
const AetherTerminal = dynamic(() => import("./AetherTerminal"));
const CommunicationInterface = dynamic(() => import("./CommunicationInterface"));

const INIT_SESSION_KEY = "aether-init-seen";

export default function AetherExperience() {
  const { armorMode, setArmorMode, pulseCount, triggerPulse } = useAetherTheme();
  const { soundEnabled, toggleSound, playTone } = useAetherAudio();
  const { setMode } = usePortfolioMode();
  const router = useRouter();
  const [showInit, setShowInit] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState("bus");

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem(INIT_SESSION_KEY);
      if (!seen) {
        const timer = window.setTimeout(() => setShowInit(true), 0);
        return () => window.clearTimeout(timer);
      }
    } catch {
      /* ignore sessionStorage errors */
    }
  }, []);

  const handleInitComplete = useCallback(() => {
    setShowInit(false);
    try {
      sessionStorage.setItem(INIT_SESSION_KEY, "1");
    } catch {
      /* ignore sessionStorage errors */
    }
  }, []);

  const handleArmorChange = useCallback(
    (next: "superior" | "classic") => {
      setArmorMode(next);
      playTone("theme");
    },
    [playTone, setArmorMode]
  );

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const executeAction = useCallback(
    (actionId: AetherActionId) => {
      switch (actionId) {
        case "open-projects":
          scrollToId("aether-projects");
          break;
        case "show-bus":
          setSelectedProjectId("bus");
          scrollToId("aether-projects");
          break;
        case "show-jobshield":
          setSelectedProjectId("job");
          scrollToId("aether-projects");
          break;
        case "show-energy":
          setSelectedProjectId("energy");
          scrollToId("aether-projects");
          break;
        case "show-life-lens":
          setSelectedProjectId("life");
          scrollToId("aether-projects");
          break;
        case "show-sign-language":
          setSelectedProjectId("sign");
          scrollToId("aether-projects");
          break;
        case "open-intelligence":
        case "launch-bus-sim":
          scrollToId("aether-intelligence");
          break;
        case "open-profile":
          scrollToId("aether-about");
          break;
        case "show-journey":
          scrollToId("aether-journey");
          break;
        case "open-telemetry":
          scrollToId("aether-telemetry");
          break;
        case "open-terminal":
          scrollToId("aether-terminal");
          break;
        case "open-contact":
          scrollToId("aether-contact");
          break;
        case "activate-superior":
          handleArmorChange("superior");
          break;
        case "activate-classic":
          handleArmorChange("classic");
          break;
        case "activate-recruiter":
          setMode("recruiter");
          router.push("/");
          break;
        case "open-github":
          window.open(AETHER_CONFIG.links.github, "_blank", "noopener,noreferrer");
          break;
        case "open-linkedin":
          window.open(AETHER_CONFIG.links.linkedin, "_blank", "noopener,noreferrer");
          break;
        case "open-leetcode":
          window.open(AETHER_CONFIG.links.leetcode, "_blank", "noopener,noreferrer");
          break;
        default:
          break;
      }
    },
    [handleArmorChange, router, setMode]
  );

  return (
    <div className={styles.aetherRoot} data-armor={armorMode}>
      <div className={styles.aetherBackdrop} aria-hidden="true" />
      <div className={styles.aetherGrid} aria-hidden="true" />

      <InitializationSequence visible={showInit} onComplete={handleInitComplete} />

      <AetherNavigation armorMode={armorMode} onArmorChange={handleArmorChange} />

      <main>
        <AetherHero
          armorMode={armorMode}
          pulseCount={pulseCount}
          onCoreClick={triggerPulse}
        />
        <EngineeringArchives
          armorMode={armorMode}
          selectedId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <IntelligenceNetwork />
        <OperatorProfile />
        <AetherJourney />
        <LiveTelemetry />
        <AetherTerminal
          armorMode={armorMode}
          onToggleArmor={() =>
            handleArmorChange(armorMode === "superior" ? "classic" : "superior")
          }
          onExecuteAction={executeAction}
        />
        <CommunicationInterface />
      </main>

      <AetherAssistant
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onPlayTone={playTone}
        onExecuteAction={executeAction}
      />
    </div>
  );
}
