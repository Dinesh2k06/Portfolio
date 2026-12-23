"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Braces, GitBranch, RefreshCw } from "lucide-react";
import { Github } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio-profile";
import styles from "@/app/design-preview/preview.module.css";

type StatsPayload = {
  githubProfile: { publicRepos: number; followers: number } | null;
  githubRepos: { name: string; htmlUrl: string; language: string }[];
  leetcode: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
  } | null;
};

export default function LiveTelemetry() {
  const [data, setData] = useState<StatsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const fetchStats = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch("/api/stats", { signal, cache: "no-store" });
      if (!res.ok) throw new Error("Stats unavailable");
      const json = (await res.json()) as StatsPayload;
      setData(json);
      setFailed(false);
    } catch {
      if (!signal?.aborted) {
        setData(null);
        setFailed(true);
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => void fetchStats(controller.signal), 0);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [fetchStats]);

  const langBreakdown = useMemo(() => {
    if (!data?.githubRepos?.length) return [];
    const counts = new Map<string, number>();
    for (const r of data.githubRepos) {
      const lang = r.language || "Code";
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [data]);

  const github = data?.githubProfile;
  const lc = data?.leetcode;
  const lcTotal = lc?.totalSolved || 0;

  return (
    <>
      <div className={styles.aetherConduit} aria-hidden="true">
        <div className={styles.conduitLine} />
        <div className={styles.conduitNode} />
      </div>

      <section id="aether-telemetry" className={styles.archivesSection}>
        <div className={styles.archivesHeader}>
          <div>
            <span className={styles.aetherProtocolTag}>
              <span className={styles.aetherPulseDot} aria-hidden="true" />
              06 / LIVE TELEMETRY
            </span>
            <h2 className={styles.archivesTitle}>
              GitHub &amp;{" "}
              <span className={styles.archivesTitleGradient}>LeetCode Signals.</span>
            </h2>
            <p className={styles.archivesLead}>
              Verified public profile metrics fetched from the existing server endpoint.
            </p>
          </div>

          <button
            type="button"
            className={styles.aetherBtnSecondary}
            disabled={loading}
            onClick={() => {
              setLoading(true);
              setFailed(false);
              void fetchStats();
            }}
          >
            <RefreshCw size={15} className={loading ? styles.aetherSpin : ""} />
            <span>{loading ? "Syncing…" : "Refresh telemetry"}</span>
          </button>
        </div>

        <div className={styles.telemetryGrid} aria-busy={loading}>
          {/* GitHub Telemetry */}
          <article className={styles.telemetryCard}>
            <div className={styles.telemetryHead}>
              <div className={styles.telemetryTitleGroup}>
                <span className={styles.telemetryIcon}>
                  <Github size={20} />
                </span>
                <div>
                  <h3>GitHub</h3>
                  <small>@Dinesh2k06</small>
                </div>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
                className={styles.assistantIconBtn}
              >
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className={styles.exhibitStats}>
              <div className={styles.exhibitStatCard}>
                <small>PUBLIC REPOSITORIES</small>
                <strong>{loading ? "…" : github?.publicRepos ?? "—"}</strong>
              </div>
              <div className={styles.exhibitStatCard}>
                <small>FOLLOWERS</small>
                <strong>{loading ? "…" : github?.followers ?? "—"}</strong>
              </div>
            </div>

            {langBreakdown.length > 0 && (
              <div className={styles.langRow} aria-label="Recent repository languages">
                {langBreakdown.map(([lang, count]) => (
                  <span key={lang} className={styles.stageTechBadge}>
                    {lang} ({count})
                  </span>
                ))}
              </div>
            )}

            <div className={styles.telemetryRepoList}>
              {loading ? (
                <p className={styles.telemetryStatus}>Fetching repositories…</p>
              ) : data?.githubRepos?.length ? (
                data.githubRepos.slice(0, 4).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.telemetryRepoItem}
                  >
                    <GitBranch size={14} />
                    <span>{repo.name}</span>
                    <small>{repo.language}</small>
                    <ArrowUpRight size={13} />
                  </a>
                ))
              ) : (
                <p className={styles.telemetryStatus}>
                  Recent repositories currently unavailable. Open GitHub for latest activity.
                </p>
              )}
            </div>
          </article>

          {/* LeetCode Telemetry */}
          <article className={styles.telemetryCard}>
            <div className={styles.telemetryHead}>
              <div className={styles.telemetryTitleGroup}>
                <span className={styles.telemetryIcon}>
                  <Braces size={20} />
                </span>
                <div>
                  <h3>LeetCode</h3>
                  <small>@Dinesh__2006</small>
                </div>
              </div>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open LeetCode profile"
                className={styles.assistantIconBtn}
              >
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className={styles.exhibitStatCard}>
              <small>PROBLEMS SOLVED</small>
              <strong>{loading ? "…" : lc?.totalSolved ?? "—"}</strong>
            </div>

            {loading ? (
              <p className={styles.telemetryStatus}>Fetching problem counts…</p>
            ) : lc ? (
              <>
                {lcTotal > 0 && (
                  <div className={styles.lcStacked} aria-hidden="true">
                    <span
                      className={styles.lcEasy}
                      style={{ width: `${(lc.easySolved / lcTotal) * 100}%` }}
                    />
                    <span
                      className={styles.lcMed}
                      style={{ width: `${(lc.mediumSolved / lcTotal) * 100}%` }}
                    />
                    <span
                      className={styles.lcHard}
                      style={{ width: `${(lc.hardSolved / lcTotal) * 100}%` }}
                    />
                  </div>
                )}

                <div className={styles.lcList}>
                  {(
                    [
                      ["Easy", lc.easySolved, styles.lcEasy],
                      ["Medium", lc.mediumSolved, styles.lcMed],
                      ["Hard", lc.hardSolved, styles.lcHard],
                    ] as const
                  ).map(([label, val, cls]) => (
                    <div key={label} className={styles.lcRow}>
                      <span>{label}</span>
                      <div className={styles.lcTrack}>
                        <span
                          className={cls}
                          style={{ width: `${lcTotal ? (val / lcTotal) * 100 : 0}%` }}
                        />
                      </div>
                      <strong>{val}</strong>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className={styles.telemetryStatus}>
                Live problem counts are currently unavailable. Open LeetCode to view current stats.
              </p>
            )}
          </article>
        </div>

        <p className={styles.telemetryStateNote} role="status">
          {loading
            ? "State: Loading live telemetry…"
            : failed
              ? "State: Telemetry service unreachable. Try refreshing."
              : github && lc
                ? "State: Live profile data loaded (cached server-side for 5m)."
                : github || lc
                  ? "State: Partial live data loaded (one upstream source unavailable)."
                  : "State: Telemetry temporarily unavailable."}
        </p>
      </section>
    </>
  );
}
