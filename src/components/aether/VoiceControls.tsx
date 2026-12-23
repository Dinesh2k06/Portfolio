"use client";

import { Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

type VoiceControlsProps = {
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  voiceOutputEnabled: boolean;
  soundEnabled: boolean;
  voiceError: string | null;
  onStartListening: () => void;
  onStopListening: () => void;
  onToggleVoiceOutput: () => void;
  onStopSpeaking: () => void;
  onToggleSound: () => void;
};

export default function VoiceControls({
  recognitionSupported,
  synthesisSupported,
  isListening,
  isSpeaking,
  voiceOutputEnabled,
  soundEnabled,
  voiceError,
  onStartListening,
  onStopListening,
  onToggleVoiceOutput,
  onStopSpeaking,
  onToggleSound,
}: VoiceControlsProps) {
  return (
    <div className={styles.voiceBar}>
      <div className={styles.voiceBtnGroup}>
        {recognitionSupported ? (
          <button
            type="button"
            className={`${styles.voiceIconBtn} ${isListening ? styles.voiceBtnActive : ""}`}
            onClick={isListening ? onStopListening : onStartListening}
            aria-pressed={isListening}
            aria-label={isListening ? "Stop microphone listening" : "Activate microphone input"}
            title={
              isListening
                ? "Stop listening"
                : "Voice input (browser speech recognition may use an external speech service)"
            }
          >
            {isListening ? <MicOff size={15} /> : <Mic size={15} />}
            <span>{isListening ? "Stop Mic" : "Voice"}</span>
          </button>
        ) : (
          <span className={styles.voiceUnavailableTag} title="Web Speech API unavailable in this browser">
            Mic unavailable
          </span>
        )}

        {synthesisSupported && (
          <button
            type="button"
            className={`${styles.voiceIconBtn} ${voiceOutputEnabled ? styles.voiceBtnActive : ""}`}
            onClick={() => {
              if (isSpeaking) onStopSpeaking();
              onToggleVoiceOutput();
            }}
            aria-pressed={voiceOutputEnabled}
            aria-label={voiceOutputEnabled ? "Disable spoken responses" : "Enable spoken responses"}
            title="Toggle spoken assistant replies"
          >
            {voiceOutputEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{voiceOutputEnabled ? "Speech On" : "Speech Off"}</span>
          </button>
        )}

        <button
          type="button"
          className={`${styles.voiceIconBtn} ${soundEnabled ? styles.voiceBtnActive : ""}`}
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? "Mute AETHER UI audio" : "Enable AETHER UI audio"}
          title="Optional procedural UI sound effects (muted by default)"
        >
          <span>{soundEnabled ? "SFX On" : "SFX Muted"}</span>
        </button>
      </div>

      {voiceError && (
        <p className={styles.voiceErrorMsg} role="status">
          {voiceError}
        </p>
      )}
    </div>
  );
}
