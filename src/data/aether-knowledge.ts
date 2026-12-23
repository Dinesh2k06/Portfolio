import { PROFILE } from "./portfolio-profile";
import { projects } from "@/components/project-data";

export const AETHER_KNOWLEDGE = {
  identity: {
    name: PROFILE.name,
    role: PROFILE.title,
    summary: PROFILE.summary,
    disclaimer:
      "I am a local portfolio assistant grounded strictly in Dinesh S's verified portfolio data—not a general-purpose large language model.",
  },
  education: {
    degree: PROFILE.education.degree,
    institution: PROFILE.education.institution,
    period: PROFILE.education.period,
    cgpa: PROFILE.education.cgpa,
  },
  experience: {
    role: PROFILE.experience.role,
    organization: PROFILE.experience.organization,
    period: PROFILE.experience.period,
    summary: PROFILE.experience.summary,
  },
  skills: PROFILE.skills,
  links: PROFILE.links,
  projects,
  quickSuggestions: [
    "Who is Dinesh?",
    "What is his CGPA?",
    "Explain JobShield",
    "Launch Bus ETA Simulator",
    "What technologies does he use?",
    "Switch to Classic Mode",
  ],
} as const;
