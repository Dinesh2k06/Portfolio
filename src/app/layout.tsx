import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PortfolioModeProvider } from "@/components/PortfolioModeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://dineshportfolio-eta.vercel.app"),
  title: "Dinesh S | AI/ML & Full Stack Developer",
  description:
    "Explore Dinesh S's interactive engineering portfolio featuring artificial intelligence, machine learning, full-stack development, and the AETHER Protocol experience.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Dinesh S | AI/ML & Full Stack Developer",
    description:
      "Explore Dinesh S's interactive engineering portfolio featuring artificial intelligence, machine learning, full-stack development, and the AETHER Protocol experience.",
    type: "website",
    url: "/",
    images: ["/assets/profile-v2.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light')}catch(e){}` }} />
      </head>
      <body>
        <ThemeProvider>
          <PortfolioModeProvider>{children}</PortfolioModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
