"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Briefcase, Menu, X } from "lucide-react";
import { AETHER_CONFIG, type AetherThemeMode } from "@/data/aether-config";
import { usePortfolioMode } from "@/components/PortfolioModeProvider";
import ArmorThemeSwitch from "./ArmorThemeSwitch";
import styles from "@/app/design-preview/preview.module.css";

type AetherNavigationProps = {
  armorMode: AetherThemeMode;
  onArmorChange: (mode: AetherThemeMode) => void;
};

export default function AetherNavigation({
  armorMode,
  onArmorChange,
}: AetherNavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setMode } = usePortfolioMode();
  const router = useRouter();

  const openRecruiterView = () => {
    setMode("recruiter");
    setMobileOpen(false);
    router.push("/");
  };

  return (
    <header className={styles.aetherHeader}>
      <nav className={styles.aetherNav} aria-label="AETHER navigation">
        <a href="#aether-home" className={styles.aetherBrand} onClick={() => setMobileOpen(false)}>
          <span className={styles.aetherBrandGlyph} aria-hidden="true" />
          <span>{AETHER_CONFIG.protocol}</span>
        </a>

        <div className={styles.aetherLinks}>
          {AETHER_CONFIG.navItems.map((item) =>
            item.href.startsWith("/") ? (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ) : (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            )
          )}
        </div>

        <div className={styles.aetherNavActions}>
          <ArmorThemeSwitch armorMode={armorMode} onChange={onArmorChange} />
          <button
            type="button"
            className={styles.aetherRecruiterBtn}
            onClick={openRecruiterView}
          >
            <Briefcase size={13} />
            <span>Recruiter View</span>
          </button>
          <button
            type="button"
            className={styles.aetherMobileToggle}
            aria-expanded={mobileOpen}
            aria-controls="aether-mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className={styles.aetherMobileDrawer} id="aether-mobile-nav">
          <ArmorThemeSwitch armorMode={armorMode} onChange={onArmorChange} />
          <div className={styles.aetherMobileLinks}>
            {AETHER_CONFIG.navItems.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} />
                </Link>
              ) : (
                <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} />
                </a>
              )
            )}
            <button
              type="button"
              className={styles.aetherBtnSecondary}
              style={{ marginTop: 6, justifyContent: "center" }}
              onClick={openRecruiterView}
            >
              <Briefcase size={15} /> Recruiter View
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
