"use client";

import { useCallback, useRef, useState } from "react";
import { AETHER_KNOWLEDGE } from "@/data/aether-knowledge";
import type { AetherActionId } from "@/lib/aether/aether-actions";
import { resolveAetherIntent } from "@/lib/aether/aether-intents";

export type AssistantVisualState =
  | "idle"
  | "listening"
  | "processing"
  | "speaking"
  | "unavailable";

export type AssistantMessage = {
  id: number;
  sender: "user" | "assistant";
  text: string;
  actionId?: AetherActionId;
  followUps?: string[];
};

const INITIAL_MESSAGES: AssistantMessage[] = [
  {
    id: 1,
    sender: "assistant",
    text: `AETHER Assistant online. ${AETHER_KNOWLEDGE.identity.disclaimer} Ask about Dinesh's projects, 8.34 CGPA, tech stack, or try commands like "Show JobShield" or "Switch to Classic Mode".`,
    followUps: ["Who is Dinesh?", "Explain JobShield", "Launch Bus ETA Simulator"],
  },
];

export function useAetherAssistant({
  onExecuteAction,
  onSpeak,
}: {
  onExecuteAction: (actionId: AetherActionId) => void;
  onSpeak: (text: string) => void;
}) {
  const [messages, setMessages] = useState<AssistantMessage[]>(INITIAL_MESSAGES);
  const [isProcessing, setIsProcessing] = useState(false);
  const nextId = useRef(2);

  const ask = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;

      const userMsg: AssistantMessage = {
        id: nextId.current++,
        sender: "user",
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsProcessing(true);

      window.setTimeout(() => {
        const res = resolveAetherIntent(trimmed);
        const assistantMsg: AssistantMessage = {
          id: nextId.current++,
          sender: "assistant",
          text: res.answer,
          actionId: res.actionId,
          followUps: res.followUps,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsProcessing(false);
        onSpeak(res.answer);

        if (res.actionId) {
          onExecuteAction(res.actionId);
        }
      }, 180);
    },
    [onExecuteAction, onSpeak]
  );

  const resetSession = useCallback(() => {
    setMessages(INITIAL_MESSAGES);
  }, []);

  return { messages, isProcessing, ask, resetSession };
}
