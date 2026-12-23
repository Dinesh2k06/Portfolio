"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Sparkles } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

const CHECKINS = ["Focused", "Balanced", "Tired", "Recharging"] as const;
const HABITS = ["Hydration check", "Short walk break", "Screen-off wind down"] as const;

export default function LifeLensExhibit() {
  const [mood, setMood] = useState<(typeof CHECKINS)[number]>("Balanced");
  const [habits, setHabits] = useState<string[]>(["Hydration check"]);

  const toggleHabit = (h: string) => {
    setHabits((prev) =>
      prev.includes(h) ? prev.filter((item) => item !== h) : [...prev, h]
    );
  };

  return (
    <div className={styles.exhibitBox}>
      <div className={styles.exhibitBanner}>
        <span className={styles.exhibitSimLabel}>
          <Sparkles size={12} /> SOFTWARE PROTOTYPE · NOT A MEDICAL SERVICE
        </span>
        <span>Accessible Wellbeing UI</span>
      </div>

      <div className={styles.exhibitGrid}>
        <div className={styles.exhibitVisual}>
          <div style={{ font: "700 11px var(--mono)", color: "var(--a-muted)" }}>
            DAILY CHECK-IN
          </div>
          <div className={styles.exhibitChipRow}>
            {CHECKINS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={mood === item}
                className={`${styles.exhibitChip} ${
                  mood === item ? styles.exhibitChipActive : ""
                }`}
                onClick={() => setMood(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div style={{ font: "700 11px var(--mono)", color: "var(--a-muted)", marginTop: 6 }}>
            HABIT TRACKING
          </div>
          <div className={styles.habitList}>
            {HABITS.map((habit) => {
              const done = habits.includes(habit);
              return (
                <button
                  key={habit}
                  type="button"
                  aria-pressed={done}
                  className={`${styles.habitBtn} ${done ? styles.habitBtnActive : ""}`}
                  onClick={() => toggleHabit(habit)}
                >
                  <span>{habit}</span>
                  {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.exhibitControls}>
          <div className={styles.exhibitStats}>
            <div className={styles.exhibitStatCard}>
              <small>CHECK-IN STATE</small>
              <strong>{mood}</strong>
            </div>
            <div className={styles.exhibitStatCard}>
              <small>HABITS LOGGED</small>
              <strong>
                {habits.length} / {HABITS.length}
              </strong>
            </div>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 10,
              border: "1px solid var(--a-border)",
              background: "var(--a-bg)",
              fontSize: 13,
              lineHeight: 1.55,
              color: "var(--a-muted)",
            }}
          >
            <strong style={{ color: "var(--a-fg)", display: "block", marginBottom: 4 }}>
              Prototype Scope
            </strong>
            Demonstrates conversational check-in layout and habit organization connected to
            Firebase &amp; Gemini API concepts. Informational only — no medical guidance.
          </div>
        </div>
      </div>
    </div>
  );
}
