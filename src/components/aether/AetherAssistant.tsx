"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Command, Sparkles } from "lucide-react";
import type { AetherActionId } from "@/lib/aether/aether-actions";
import { useAetherAssistant, type AssistantVisualState } from "@/hooks/useAetherAssistant";
import { useVoiceInterface } from "@/hooks/useVoiceInterface";
import type { AetherTone } from "@/hooks/useAetherAudio";
import AetherCommandPalette from "./AetherCommandPalette";
import styles from "@/app/design-preview/preview.module.css";

const AssistantPanel = dynamic(() => import("./AssistantPanel"), { ssr: false });

type AetherAssistantProps = {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onPlayTone: (tone: AetherTone) => void;
  onExecuteAction: (actionId: AetherActionId) => void;
};

export default function AetherAssistant({
  soundEnabled,
  onToggleSound,
  onPlayTone,
  onExecuteAction,
}: AetherAssistantProps) {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const askRef = useRef<((text: string) => void) | null>(null);

  const voice = useVoiceInterface({
    onTranscript: (text) => {
      askRef.current?.(text);
    },
  });

  const handleAction = useCallback(
    (actionId: AetherActionId) => {
      if (actionId === "open-palette") {
        setPaletteOpen(true);
        return;
      }
      onPlayTone("nav");
      onExecuteAction(actionId);
    },
    [onExecuteAction, onPlayTone]
  );

  const assistant = useAetherAssistant({
    onExecuteAction: handleAction,
    onSpeak: voice.speak,
  });

  useEffect(() => {
    askRef.current = assistant.ask;
  }, [assistant.ask]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        voice.stopListening();
        voice.stopSpeaking();
        setOpen(false);
        onPlayTone("close");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onPlayTone, voice]);

  const visualState: AssistantVisualState = voice.isListening
    ? "listening"
    : assistant.isProcessing
      ? "processing"
      : voice.isSpeaking
        ? "speaking"
        : !voice.recognitionSupported && voice.voiceError
          ? "unavailable"
          : "idle";

  const closeAssistant = () => {
    voice.stopListening();
    voice.stopSpeaking();
    setOpen(false);
    setMinimized(false);
    onPlayTone("close");
  };

  const openAssistant = () => {
    setOpen(true);
    setMinimized(false);
    onPlayTone("open");
  };

  return (
    <>
      <div className={styles.assistantLauncher}>
        {(!open || minimized) && (
          <div className={styles.launcherGroup}>
            <button
              type="button"
              className={styles.launcherPaletteBtn}
              onClick={() => setPaletteOpen(true)}
              aria-label="Open AETHER Command Palette"
              title="Command Palette (Ctrl/Cmd + K)"
            >
              <Command size={14} />
              <span>K</span>
            </button>
            <button
              type="button"
              className={styles.launcherMainBtn}
              onClick={openAssistant}
              aria-label={minimized ? "Restore AETHER Assistant" : "Open AETHER Assistant"}
            >
              <Sparkles size={16} aria-hidden="true" />
              <span className={styles.launcherLabel}>
                {minimized ? "Restore AETHER" : "AETHER Assistant"}
              </span>
            </button>
          </div>
        )}

        {open && !minimized && (
          <AssistantPanel
            messages={assistant.messages}
            visualState={visualState}
            recognitionSupported={voice.recognitionSupported}
            synthesisSupported={voice.synthesisSupported}
            isListening={voice.isListening}
            isSpeaking={voice.isSpeaking}
            voiceOutputEnabled={voice.voiceOutputEnabled}
            soundEnabled={soundEnabled}
            voiceError={voice.voiceError}
            onAsk={assistant.ask}
            onExecuteAction={handleAction}
            onReset={assistant.resetSession}
            onMinimize={() => {
              voice.stopListening();
              voice.stopSpeaking();
              setMinimized(true);
            }}
            onClose={closeAssistant}
            onStartListening={voice.startListening}
            onStopListening={voice.stopListening}
            onToggleVoiceOutput={() => voice.setVoiceOutputEnabled((v) => !v)}
            onStopSpeaking={voice.stopSpeaking}
            onToggleSound={onToggleSound}
          />
        )}
      </div>

      <AetherCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onExecuteAction={handleAction}
      />
    </>
  );
}
