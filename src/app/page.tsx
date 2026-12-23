"use client";

import Header from "@/components/Header";
import RecruiterView from "@/components/RecruiterView";
import AetherExperience from "@/components/aether/AetherExperience";
import { usePortfolioMode } from "@/components/PortfolioModeProvider";
import { PROFILE } from "@/data/portfolio-profile";
import { ArrowUp, ArrowUpRight, Code } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Home() {
  const { mode } = usePortfolioMode();

  if (mode === "recruiter") {
    return (
      <>
        <Header />
        <main>
          <RecruiterView />
          <section className="section container" id="contact">
            <div className="contact-panel">
              <div className="contact-decoration" aria-hidden="true" />
              <div className="contact-copy">
                <p className="eyebrow section-label">
                  <span /> CONTACT
                </p>
                <h2>
                  Let’s build something
                  <br />
                  <span className="gradient-text">meaningful.</span>
                </h2>
                <p>
                  Open to connecting about AI, software engineering, projects and learning
                  opportunities.
                </p>
                <div className="contact-actions">
                  <a
                    className="button button-primary"
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin size={20} /> Connect on LinkedIn <ArrowUpRight size={17} />
                  </a>
                  <a
                    className="button button-secondary"
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={20} /> GitHub <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
              <span className="contact-symbol" aria-hidden="true">
                <Code size={160} strokeWidth={0.8} />
              </span>
            </div>
          </section>
        </main>
        <footer className="container footer">
          <div>
            <a className="wordmark" href="#recruiter-overview">
              <span className="brand-icon" aria-hidden="true">
                D<span>.</span>
              </span>
              <span>{PROFILE.name}</span>
            </a>
            <span className="footer-copy">
              <span className="status-dot" aria-hidden="true" /> Open to AI/ML &amp; Full-Stack
              opportunities
            </span>
          </div>
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <a href="#recruiter-overview" className="back-top">
            Back to top <ArrowUp size={17} />
          </a>
        </footer>
      </>
    );
  }

  return <AetherExperience />;
}
