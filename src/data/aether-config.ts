import { PROFILE } from "./portfolio-profile";

export type AetherThemeMode = "superior" | "classic";

export const AETHER_CONFIG = {
  protocol: "AETHER",
  subtitle: "ENGINEERING PORTFOLIO",
  developer: PROFILE.name,
  monogram: "DINESH S",
  role: PROFILE.title.toUpperCase(),
  statement:
    "Building intelligent systems that connect data, software, and human experiences.",
  education: `${PROFILE.education.degree} · ${PROFILE.education.institution}`,
  cgpa: PROFILE.education.cgpa,
  links: PROFILE.links,
  navItems: [
    { label: "Home", href: "#aether-home" },
    { label: "Projects", href: "#aether-projects" },
    { label: "Intelligence", href: "#aether-intelligence" },
    { label: "About", href: "#aether-about" },
    { label: "Contact", href: "#aether-contact" },
  ],
} as const;
