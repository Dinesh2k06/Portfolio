export type AetherActionId =
  | "open-projects"
  | "show-bus"
  | "show-jobshield"
  | "show-energy"
  | "show-life-lens"
  | "show-sign-language"
  | "launch-bus-sim"
  | "open-intelligence"
  | "open-profile"
  | "show-journey"
  | "open-telemetry"
  | "open-terminal"
  | "open-contact"
  | "activate-recruiter"
  | "activate-superior"
  | "activate-classic"
  | "open-github"
  | "open-linkedin"
  | "open-leetcode"
  | "open-palette";

export type AetherActionDescriptor = {
  id: AetherActionId;
  label: string;
  description: string;
};

export const ALLOWLISTED_ACTIONS: Record<AetherActionId, AetherActionDescriptor> = {
  "open-projects": {
    id: "open-projects",
    label: "Open Engineering Archives",
    description: "Scroll to the interactive project exhibition.",
  },
  "show-bus": {
    id: "show-bus",
    label: "Show Bus Arrival Project",
    description: "Open Parent Bus Arrival & Delay Prediction in Engineering Archives.",
  },
  "show-jobshield": {
    id: "show-jobshield",
    label: "Show JobShield",
    description: "Open JobShield in Engineering Archives.",
  },
  "show-energy": {
    id: "show-energy",
    label: "Show AI Energy Optimization",
    description: "Open AI-Based Energy Optimization in Engineering Archives.",
  },
  "show-life-lens": {
    id: "show-life-lens",
    label: "Show Life Lens",
    description: "Open Life Lens in Engineering Archives.",
  },
  "show-sign-language": {
    id: "show-sign-language",
    label: "Show Sign Language to Text",
    description: "Open Sign Language to Text in Engineering Archives.",
  },
  "launch-bus-sim": {
    id: "launch-bus-sim",
    label: "Launch Bus ETA Simulator",
    description: "Jump to the Intelligence Lab and open the ETA Prediction simulation.",
  },
  "open-intelligence": {
    id: "open-intelligence",
    label: "Open Intelligence Network",
    description: "Scroll to the Technology Core, AI Lab, and Ecosystem Explorer.",
  },
  "open-profile": {
    id: "open-profile",
    label: "Open Operator Profile",
    description: "Scroll to Dinesh's Operator Profile, education, and objectives.",
  },
  "show-journey": {
    id: "show-journey",
    label: "Show Engineering Journey",
    description: "Scroll to the interactive Engineering Journey timeline.",
  },
  "open-telemetry": {
    id: "open-telemetry",
    label: "Open Live Telemetry",
    description: "Scroll to live GitHub and LeetCode telemetry.",
  },
  "open-terminal": {
    id: "open-terminal",
    label: "Open Terminal",
    description: "Scroll to the AETHER simulated command terminal.",
  },
  "open-contact": {
    id: "open-contact",
    label: "Open Contact",
    description: "Scroll to verified public communication links.",
  },
  "activate-recruiter": {
    id: "activate-recruiter",
    label: "Activate Recruiter Mode",
    description: "Switch to the fast Recruiter overview on the main portfolio.",
  },
  "activate-superior": {
    id: "activate-superior",
    label: "Activate Superior Mode",
    description: "Switch AETHER to Superior titanium light theme.",
  },
  "activate-classic": {
    id: "activate-classic",
    label: "Switch to Classic Mode",
    description: "Switch AETHER to Classic crimson & gold dark theme.",
  },
  "open-github": {
    id: "open-github",
    label: "Open GitHub Profile",
    description: "Open Dinesh's public GitHub profile in a new tab.",
  },
  "open-linkedin": {
    id: "open-linkedin",
    label: "Open LinkedIn Profile",
    description: "Open Dinesh's LinkedIn profile in a new tab.",
  },
  "open-leetcode": {
    id: "open-leetcode",
    label: "Open LeetCode Profile",
    description: "Open Dinesh's LeetCode profile in a new tab.",
  },
  "open-palette": {
    id: "open-palette",
    label: "Open Command Palette",
    description: "Open the keyboard-accessible AETHER Command Palette.",
  },
};
