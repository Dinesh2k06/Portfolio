import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AETHER Protocol — Dinesh S | Design Preview",
  description:
    "Experimental AETHER Protocol engineering portfolio prototype by Dinesh S, AI/ML & Full Stack Developer.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignPreviewLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
