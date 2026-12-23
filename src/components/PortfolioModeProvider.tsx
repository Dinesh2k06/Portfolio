"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type PortfolioMode = "experience" | "recruiter";

type ModeContextValue = {
  mode: PortfolioMode;
  setMode: (mode: PortfolioMode) => void;
  toggleMode: () => void;
};

const PortfolioModeContext = createContext<ModeContextValue | undefined>(undefined);

export function PortfolioModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<PortfolioMode>("experience");

  const toggleMode = () =>
    setMode((prev) => (prev === "experience" ? "recruiter" : "experience"));

  return (
    <PortfolioModeContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </PortfolioModeContext.Provider>
  );
}

export function usePortfolioMode() {
  const ctx = useContext(PortfolioModeContext);
  if (!ctx) throw new Error("usePortfolioMode must be used within PortfolioModeProvider");
  return ctx;
}
