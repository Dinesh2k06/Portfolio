import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PortfolioModeProvider } from "@/components/PortfolioModeProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://dineshportfolio-eta.vercel.app"),
  title: "DINESH — Beyond the Algorithm | AI/ML & Full Stack Developer",
  description: "Explore Dinesh S's AI, machine learning, data science and full-stack development projects.",
  openGraph: {
    title: "Dinesh S — AI/ML & Full Stack Developer",
    description: "Selected work across intelligent systems and full-stack engineering.",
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
