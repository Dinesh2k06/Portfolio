"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Minimize2, RotateCcw, Send, X } from "lucide-react";
import { AETHER_KNOWLEDGE } from "@/data/aether-knowledge";
import { ALLOWLISTED_ACTIONS, type AetherActionId } from "@/lib/aether/aether-actions";
import type { AssistantMessage, AssistantVisualState } from "@/hooks/useAetherAssistant";
import AssistantOrb from "./AssistantOrb";
import VoiceControls from "./VoiceControls";
import styles from "@/app/design-preview/preview.module.css";

type AssistantPanelProps = {
  messages: AssistantMessage[];
  visualState: AssistantVisualState;
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  voiceOutputEnabled: boolean;
  soundEnabled: boolean;
  voiceError: string | null;
  onAsk: (q: string) => void;
  onExecuteAction: (id: AetherActionId) => void;
  onReset: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onStartListening: () => void;
  onStopListening: () => void;
  onToggleVoiceOutput: () => void;
  onStopSpeaking: () => void;
  onToggleSound: () => void;
};

export default function AssistantPanel({
  messages,
  visualState,
  recognitionSupported,
  synthesisSupported,
  isListening,
  isSpeaking,
  voiceOutputEnabled,
  soundEnabled,
  voiceError,
  onAsk,
  onExecuteAction,
  onReset,
  onMinimize,
  onClose,
  onStartListening,
  onStopListening,
  onToggleVoiceOutput,
  onStopSpeaking,
  onToggleSound,
}: AssistantPanelProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAsk(input);
    setInput("");
  };

  return (
    <section
      className={styles.assistantPanel}
      role="dialog"
      aria-label="AETHER Portfolio Assistant"
    >
      <div className={styles.assistantHeader}>
        <div className={styles.assistantIdentity}>
          <AssistantOrb state={visualState} />
          <div>
            <strong>AETHER ASSISTANT</strong>
            <small>Local Portfolio Intelligence · Verified Data</small>
          </div>
        </div>
        <div className={styles.assistantWinBtns}>
          <button
            type="button"
            className={styles.assistantIconBtn}
            onClick={onReset}
            aria-label="Reset conversation"
            title="Reset session history"
          >
            <RotateCcw size={15} />
          </button>
          <button
            type="button"
            className={styles.assistantIconBtn}
            onClick={onMinimize}
            aria-label="Minimize assistant"
            title="Minimize"
          >
            <Minimize2 size={15} />
          </button>
          <button
            type="button"
            className={styles.assistantIconBtn}
            onClick={onClose}
            aria-label="Close assistant"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <VoiceControls
        recognitionSupported={recognitionSupported}
        synthesisSupported={synthesisSupported}
        isListening={isListening}
        isSpeaking={isSpeaking}
        voiceOutputEnabled={voiceOutputEnabled}
        soundEnabled={soundEnabled}
        voiceError={voiceError}
        onStartListening={onStartListening}
        onStopListening={onStopListening}
        onToggleVoiceOutput={onToggleVoiceOutput}
        onStopSpeaking={onStopSpeaking}
        onToggleSound={onToggleSound}
      />

      <div className={styles.assistantBody} ref={scrollRef} aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={
              msg.sender === "user" ? styles.assistantMsgUser : styles.assistantMsgBot
            }
          >
            <p>{msg.text}</p>
            {msg.actionId && ALLOWLISTED_ACTIONS[msg.actionId] && (
              <button
                type="button"
                className={styles.assistantActionBtn}
                onClick={() => onExecuteAction(msg.actionId!)}
              >
                <span>{ALLOWLISTED_ACTIONS[msg.actionId].label}</span>
                <ArrowUpRight size={13} />
              </button>
            )}
            {msg.followUps && msg.followUps.length > 0 && (
              <div className={styles.assistantFollowUps}>
                {msg.followUps.map((f) => (
                  <button key={f} type="button" onClick={() => onAsk(f)}>
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.assistantSuggestions} aria-label="Quick suggested questions">
        {AETHER_KNOWLEDGE.quickSuggestions.map((q) => (
          <button key={q} type="button" onClick={() => onAsk(q)}>
            {q}
          </button>
        ))}
      </div>

      <form className={styles.assistantForm} onSubmit={onSubmit}>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Dinesh, projects, or give a command…"
          aria-label="Ask AETHER Assistant"
        />
        <button type="submit" className={styles.assistantSendBtn} aria-label="Send message">
          <Send size={15} />
        </button>
      </form>
    </section>
  );
}
