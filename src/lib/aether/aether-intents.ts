import { AETHER_KNOWLEDGE } from "@/data/aether-knowledge";
import type { AetherActionId } from "./aether-actions";

export type AssistantResponse = {
  answer: string;
  actionId?: AetherActionId;
  followUps: string[];
};

function hasAny(text: string, terms: string[]): boolean {
  return terms.some((term) => text.includes(term));
}

export function resolveAetherIntent(rawQuery: string): AssistantResponse {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return {
      answer:
        "Ask me about Dinesh's background, CGPA, internship, projects, or tech stack—or give a navigation command like 'Show JobShield' or 'Switch to Classic Mode'.",
      followUps: ["Who is Dinesh?", "What projects has he built?", "Open Intelligence Lab"],
    };
  }

  // Explicit theme commands
  if (hasAny(q, ["superior mode", "activate superior", "switch to superior", "light theme", "titanium mode"])) {
    return {
      answer: "Activating Superior Mode — polished titanium surfaces with electric-blue energy channels.",
      actionId: "activate-superior",
      followUps: ["Switch to Classic Mode", "Open Projects", "Who is Dinesh?"],
    };
  }

  if (hasAny(q, ["classic mode", "activate classic", "switch to classic", "dark theme", "crimson mode", "gold mode"])) {
    return {
      answer: "Switching to Classic Mode — obsidian surfaces with metallic crimson and warm gold energy.",
      actionId: "activate-classic",
      followUps: ["Activate Superior Mode", "Show JobShield", "Open Intelligence Lab"],
    };
  }

  // Recruiter Mode / Professional profile
  if (hasAny(q, ["recruiter", "professional profile", "resume view", "fast overview"])) {
    return {
      answer:
        "Opening Recruiter Mode for direct access to Dinesh's education (8.34 CGPA), Ravenan Technologies internship, skills matrix, and project case studies.",
      actionId: "activate-recruiter",
      followUps: ["What is his CGPA?", "What is his engineering experience?"],
    };
  }

  // Simulator command
  if (hasAny(q, ["eta simulator", "bus simulator", "launch simulator", "launch bus eta"])) {
    return {
      answer:
        "Launching the educational Bus ETA Prediction simulator inside the AI Intelligence Lab (using synthetic route data).",
      actionId: "launch-bus-sim",
      followUps: ["Explain the bus prediction project", "Open Projects"],
    };
  }

  // Specific projects
  if (hasAny(q, ["jobshield", "job shield", "fraud", "recruitment"])) {
    const p = AETHER_KNOWLEDGE.projects.find((item) => item.id === "job")!;
    return {
      answer: `${p.title} (${p.status}): ${p.description} It uses ${p.tech.join(", ")} to surface advisory risk signals and highlight suspicious phrases—not as proof of fraud.`,
      actionId: "show-jobshield",
      followUps: ["Explain the bus prediction project", "Open Projects", "What technologies does he use?"],
    };
  }

  if (hasAny(q, ["bus", "arrival", "delay", "transit"])) {
    const p = AETHER_KNOWLEDGE.projects.find((item) => item.id === "bus")!;
    return {
      answer: `${p.title} (${p.status}): ${p.description} Built as a synthetic-data prototype using ${p.tech.join(", ")}—no real student or school data is used.`,
      actionId: "show-bus",
      followUps: ["Launch Bus ETA Simulator", "Explain JobShield"],
    };
  }

  if (hasAny(q, ["energy", "optimization", "manufacturing", "csv"])) {
    const p = AETHER_KNOWLEDGE.projects.find((item) => item.id === "energy")!;
    return {
      answer: `${p.title} (${p.status}): ${p.description} It is a software-only decision-support demonstration using ${p.tech.join(", ")}.`,
      actionId: "show-energy",
      followUps: ["Show Life Lens", "Open Intelligence Lab"],
    };
  }

  if (hasAny(q, ["life lens", "wellness", "wellbeing", "flutterflow"])) {
    const p = AETHER_KNOWLEDGE.projects.find((item) => item.id === "life")!;
    return {
      answer: `${p.title} (${p.status}): ${p.description} Built with ${p.tech.join(", ")}. It is a software prototype, not a medical service.`,
      actionId: "show-life-lens",
      followUps: ["Open GitHub", "Show Sign Language to Text"],
    };
  }

  if (hasAny(q, ["sign language", "gesture", "opencv", "computer vision"])) {
    const p = AETHER_KNOWLEDGE.projects.find((item) => item.id === "sign")!;
    return {
      answer: `${p.title} (${p.status}): ${p.description} Uses ${p.tech.join(", ")} to capture frames, preprocess gestures, and classify them into text.`,
      actionId: "show-sign-language",
      followUps: ["Open GitHub", "What technologies does he use?"],
    };
  }

  // Open Projects
  if (hasAny(q, ["open projects", "show projects", "what projects", "projects has he built", "archives", "exhibits"])) {
    const names = AETHER_KNOWLEDGE.projects.map((p) => `${p.title} (${p.status})`).join("; ");
    return {
      answer: `Dinesh has five featured engineering exhibits: ${names}. I can open any of them in Engineering Archives.`,
      actionId: "open-projects",
      followUps: ["Show JobShield", "Show Bus Arrival Project", "Show Sign Language to Text"],
    };
  }

  // New Phase 5 navigation intents
  if (hasAny(q, ["operator profile", "open profile", "show profile", "about section"])) {
    return {
      answer:
        "Scrolling to Operator Profile: Dinesh S, AI/ML & Full Stack Developer pursuing B.Tech AI & DS at SNS College of Technology (8.34 CGPA).",
      actionId: "open-profile",
      followUps: ["Show Engineering Journey", "Open Live Telemetry"],
    };
  }

  if (hasAny(q, ["engineering journey", "show journey", "open journey", "timeline", "milestones"])) {
    return {
      answer:
        "Opening the Engineering Journey timeline covering Dinesh's B.Tech AI & DS degree, confirmed Ravenan Technologies internship, project prototypes, and current GenAI/RAG study.",
      actionId: "show-journey",
      followUps: ["Open Live Telemetry", "What is his CGPA?"],
    };
  }

  if (hasAny(q, ["live telemetry", "open telemetry", "stats", "statistics", "activity"])) {
    return {
      answer: "Scrolling to Live Telemetry for verified GitHub and LeetCode statistics.",
      actionId: "open-telemetry",
      followUps: ["Open Terminal", "Open GitHub"],
    };
  }

  if (hasAny(q, ["open terminal", "show terminal", "cli", "command terminal"])) {
    return {
      answer: "Scrolling to the AETHER simulated command terminal.",
      actionId: "open-terminal",
      followUps: ["Open Contact", "Open Projects"],
    };
  }

  if (hasAny(q, ["open contact", "show contact", "communication", "reach out"])) {
    return {
      answer: "Scrolling to the Communication Interface with verified LinkedIn, GitHub, and LeetCode links.",
      actionId: "open-contact",
      followUps: ["Open GitHub", "Activate Recruiter Mode"],
    };
  }

  // Intelligence Network / AI Lab
  if (hasAny(q, ["intelligence network", "intelligence lab", "open intelligence", "ai lab", "ecosystem"])) {
    return {
      answer:
        "The Intelligence Network connects Dinesh's six technology domains (Languages, AI/ML, Frontend, Backend, Databases, Infrastructure) with three educational ML simulations and a full-stack Ecosystem Explorer.",
      actionId: "open-intelligence",
      followUps: ["Launch Bus ETA Simulator", "What technologies does he use?"],
    };
  }

  // CGPA / Education
  if (hasAny(q, ["cgpa", "gpa", "grade", "college", "degree", "education", "study", "sns"])) {
    const e = AETHER_KNOWLEDGE.education;
    return {
      answer: `Dinesh is pursuing a ${e.degree} at ${e.institution} (${e.period}) with a current CGPA of ${e.cgpa}.`,
      followUps: ["What is his engineering experience?", "What projects has he built?"],
    };
  }

  // Experience / Internship (strict accuracy: only Ravenan Technologies)
  if (hasAny(q, ["experience", "intern", "internship", "ravenan", "work history", "buildstry"])) {
    const ex = AETHER_KNOWLEDGE.experience;
    const buildstryNote = q.includes("buildstry")
      ? " Note: Buildstry is not confirmed and is intentionally omitted from verified experience."
      : "";
    return {
      answer: `Confirmed experience: ${ex.role} at ${ex.organization} (${ex.period}) — ${ex.summary}${buildstryNote}`,
      followUps: ["What is his CGPA?", "Activate Recruiter Mode"],
    };
  }

  // Technologies / Skills
  if (hasAny(q, ["tech", "skill", "stack", "language", "python", "react", "next", "fastapi", "docker"])) {
    const summary = AETHER_KNOWLEDGE.skills
      .map((s) => `${s.group}: ${s.items.join(", ")}`)
      .join(" | ");
    return {
      answer: `Dinesh's verified tech stack — ${summary}.`,
      actionId: "open-intelligence",
      followUps: ["Open Intelligence Lab", "Explain JobShield"],
    };
  }

  // Links: GitHub / LinkedIn / LeetCode
  if (hasAny(q, ["github", "repo", "code", "source"])) {
    return {
      answer: `Dinesh's public GitHub profile is ${AETHER_KNOWLEDGE.links.github}.`,
      actionId: "open-github",
      followUps: ["What projects has he built?", "Where is his LinkedIn?"],
    };
  }

  if (hasAny(q, ["linkedin", "connect", "contact"])) {
    return {
      answer: `You can connect with Dinesh on LinkedIn at ${AETHER_KNOWLEDGE.links.linkedin}.`,
      actionId: "open-linkedin",
      followUps: ["Open GitHub", "Activate Recruiter Mode"],
    };
  }

  if (hasAny(q, ["leetcode", "dsa", "coding profile"])) {
    return {
      answer: `Dinesh's LeetCode profile is ${AETHER_KNOWLEDGE.links.leetcode}.`,
      actionId: "open-leetcode",
      followUps: ["Open GitHub", "What is his CGPA?"],
    };
  }

  // Who is Dinesh / Role
  if (hasAny(q, ["who is dinesh", "about dinesh", "role", "title", "introduce", "hello", "hi"])) {
    return {
      answer: `${AETHER_KNOWLEDGE.identity.name} is an ${AETHER_KNOWLEDGE.identity.role}. ${AETHER_KNOWLEDGE.identity.summary} (${AETHER_KNOWLEDGE.identity.disclaimer})`,
      followUps: ["What is his CGPA?", "What projects has he built?", "Activate Recruiter Mode"],
    };
  }

  // Unknown / Unavailable
  return {
    answer:
      "That information is not available in my local verified portfolio data. I can answer questions about Dinesh's role, 8.34 CGPA, Ravenan Technologies internship, five featured projects, tech stack, or help you navigate the portfolio.",
    followUps: ["Who is Dinesh?", "What projects has he built?", "Open Intelligence Lab"],
  };
}
