"use client";

import type { ReactNode } from "react";

type TechItem = {
  name: string;
  color: string;
  icon: ReactNode;
};

const TECH_ITEMS: TechItem[] = [
  {
    name: "Python",
    color: "#3776AB",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S3 5.9 3 9.9s2.9 3.9 2.9 3.9h1.7v-2s-.1-2.9 2.9-2.9h4.8s2.7 0 2.7-2.6V4.6S18.4 2 11.9 2Zm-2 1.6a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6S21 18.1 21 14.1s-2.9-3.9-2.9-3.9h-1.7v2s.1 2.9-2.9 2.9H8.7s-2.7 0-2.7 2.6v1.7S5.6 22 12.1 22Zm2-1.6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          d="M13.2 11.3H10.9v7.2H9.1v-7.2H6.8V9.8h6.4v1.5Zm1.4 5.4c.5.4 1.2.6 1.9.6.8 0 1.3-.3 1.3-.8 0-.5-.4-.8-1.5-1.1-1.5-.5-2.3-1.1-2.3-2.4 0-1.4 1.1-2.3 2.9-2.3.9 0 1.7.2 2.2.5l-.5 1.4c-.4-.2-1-.4-1.7-.4-.7 0-1.1.3-1.1.7 0 .5.4.7 1.6 1.1 1.5.5 2.2 1.2 2.2 2.4 0 1.4-1.1 2.4-3.1 2.4-1 0-1.9-.2-2.5-.6l.6-1.5Z"
          fill="#fff"
        />
      </svg>
    ),
  },
  {
    name: "Next.js",
    color: "#88A8FF",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
        <path
          d="M8.5 16.5V8l8.3 10.6M15.5 8v5.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "React",
    color: "#61DAFB",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    color: "#009688",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#009688" />
        <path d="M12.7 6.5 8 13h3.6l-.8 4.5L16 11h-3.6l.3-4.5Z" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "TensorFlow",
    color: "#FF6F00",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M12 3 4.5 7.3v3.5l4.5-2.6v11l3 1.7V9.4l3-1.7v3l3 1.7V7.3L12 3Z"
          fill="#FF6F00"
        />
      </svg>
    ),
  },
  {
    name: "Scikit-learn",
    color: "#F7931E",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <circle cx="9.5" cy="13.5" r="5.5" fill="#F7931E" fillOpacity=".9" />
        <circle cx="15" cy="10" r="4" fill="#3499CD" fillOpacity=".9" />
      </svg>
    ),
  },
  {
    name: "LightGBM",
    color: "#42D9B5",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M4 17 9.5 11.5l3.5 3.5L20 7.5"
          stroke="#42D9B5"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 7.5H20V12"
          stroke="#42D9B5"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "OpenCV",
    color: "#5C3EE8",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <circle cx="12" cy="7" r="3" stroke="#FF4B4B" strokeWidth="2.2" />
        <circle cx="7.5" cy="15.5" r="3" stroke="#22C55E" strokeWidth="2.2" />
        <circle cx="16.5" cy="15.5" r="3" stroke="#3B82F6" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    color: "#4169E1",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3" stroke="#4169E1" strokeWidth="1.8" />
        <path
          d="M5 7v10c0 1.66 3.13 3 7 3s7-1.34 7-3V7"
          stroke="#4169E1"
          strokeWidth="1.8"
        />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#4169E1" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: "Docker",
    color: "#2496ED",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M4 13h15.5c-.5 3.8-3.4 6-7.8 6C7 19 4.5 16.5 4 13Z"
          fill="#2496ED"
        />
        <rect x="6" y="9.5" width="2.5" height="2.5" rx=".4" fill="#2496ED" />
        <rect x="9.5" y="9.5" width="2.5" height="2.5" rx=".4" fill="#2496ED" />
        <rect x="13" y="9.5" width="2.5" height="2.5" rx=".4" fill="#2496ED" />
        <rect x="9.5" y="6" width="2.5" height="2.5" rx=".4" fill="#2496ED" />
        <rect x="13" y="6" width="2.5" height="2.5" rx=".4" fill="#2496ED" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    color: "#06B6D4",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.65 14.49 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.11 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.11-2.15-4.6-2.15Z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
];

function MarqueeGroup({
  activeSkill,
  onSelect,
  isClone = false,
}: {
  activeSkill: string;
  onSelect: (skill: string) => void;
  isClone?: boolean;
}) {
  return (
    <div
      className={isClone ? "skill-marquee-group skill-marquee-clone" : "skill-marquee-group"}
      aria-hidden={isClone || undefined}
    >
      {TECH_ITEMS.map((item) => {
        const isActive = activeSkill === item.name;
        return (
          <button
            key={item.name}
            type="button"
            tabIndex={isClone ? -1 : undefined}
            aria-pressed={isClone ? undefined : isActive}
            className={isActive ? "marquee-card active" : "marquee-card"}
            style={{ "--tech-color": item.color } as React.CSSProperties}
            onMouseEnter={() => onSelect(item.name)}
            onFocus={isClone ? undefined : () => onSelect(item.name)}
            onClick={() => onSelect(item.name)}
          >
            <span className="marquee-icon-wrap">{item.icon}</span>
            <span className="marquee-label">{item.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function TechMarquee({
  activeSkill,
  onSelect,
}: {
  activeSkill: string;
  onSelect: (skill: string) => void;
}) {
  return (
    <div className="skill-marquee" role="region" aria-label="Technology stack highlight">
      <div className="skill-marquee-track">
        <MarqueeGroup activeSkill={activeSkill} onSelect={onSelect} />
        <MarqueeGroup activeSkill={activeSkill} onSelect={onSelect} isClone />
      </div>
    </div>
  );
}
