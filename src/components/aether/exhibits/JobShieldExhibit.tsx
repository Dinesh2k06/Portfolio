"use client";

import { useState } from "react";
import { ShieldAlert, Sparkles } from "lucide-react";
import styles from "@/app/design-preview/preview.module.css";

type SampleListing = {
  id: string;
  label: string;
  segments: { text: string; flagged?: boolean }[];
  riskLevel: string;
  signals: string[];
};

const SAMPLES: SampleListing[] = [
  {
    id: "fee",
    label: "Urgent Onboarding Fee",
    segments: [
      { text: "Immediate remote role! " },
      { text: "Guaranteed ₹45,000/week", flagged: true },
      { text: " with no interview required. " },
      { text: "Pay ₹1,500 refundable verification fee", flagged: true },
      { text: " via personal wallet within 2 hours to activate your offer." },
    ],
    riskLevel: "High Risk Signals",
    signals: ["Upfront payment request", "Unrealistic guaranteed payout", "Artificial urgency"],
  },
  {
    id: "vague",
    label: "Vague Messaging Offer",
    segments: [
      { text: "Hiring junior developers for flexible projects. " },
      { text: "Contact HR only via private chat app", flagged: true },
      { text: " and share " },
      { text: "bank account details for setup", flagged: true },
      { text: " before receiving role documentation." },
    ],
    riskLevel: "Elevated Risk Signals",
    signals: ["Off-platform private channel", "Early sensitive financial info request"],
  },
  {
    id: "standard",
    label: "Standard Engineering Post",
    segments: [
      {
        text: "Software Engineering Intern — Python & FastAPI. Responsibilities include API testing, documentation, and code reviews with the engineering team. Apply via official careers portal.",
      },
    ],
    riskLevel: "Low Risk Signals",
    signals: ["Clear technical scope", "Official application channel", "No payment requests"],
  },
];

export default function JobShieldExhibit() {
  const [sampleId, setSampleId] = useState<string>("fee");
  const sample = SAMPLES.find((s) => s.id === sampleId) ?? SAMPLES[0];

  return (
    <div className={styles.exhibitBox}>
      <div className={styles.exhibitBanner}>
        <span className={styles.exhibitSimLabel}>
          <Sparkles size={12} /> SYNTHETIC DEMONSTRATION · ADVISORY SIGNALS ONLY
        </span>
        <span>Explainable Text Pipeline</span>
      </div>

      <div className={styles.exhibitChipRow} role="tablist" aria-label="Sample job listings">
        {SAMPLES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === sampleId}
            className={`${styles.exhibitChip} ${
              item.id === sampleId ? styles.exhibitChipActive : ""
            }`}
            onClick={() => setSampleId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.exhibitGrid}>
        <div className={styles.exhibitVisual}>
          <div style={{ font: "700 11px var(--mono)", color: "var(--a-muted)" }}>
            PHRASE INSPECTION
          </div>
          <div className={styles.sampleBox}>
            {sample.segments.map((seg, i) =>
              seg.flagged ? (
                <mark key={i} className={styles.phraseFlag}>
                  {seg.text}
                </mark>
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )}
          </div>
        </div>

        <div className={styles.exhibitControls}>
          <div className={styles.exhibitStatCard}>
            <small>ADVISORY ASSESSMENT</small>
            <strong style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ShieldAlert size={17} /> {sample.riskLevel}
            </strong>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ font: "700 11px var(--mono)", color: "var(--a-muted)" }}>
              EXPLAINABLE INDICATORS
            </span>
            {sample.signals.map((sig) => (
              <div
                key={sig}
                style={{
                  padding: "7px 10px",
                  borderRadius: 8,
                  border: "1px solid var(--a-border)",
                  background: "var(--a-bg)",
                  fontSize: 12.5,
                  color: "var(--a-fg)",
                }}
              >
                {sig}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
