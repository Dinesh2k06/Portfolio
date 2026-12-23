"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Braces, GitBranch, RefreshCw } from "lucide-react";
import { Github } from "./Icons";
import { AnimatedNumber } from "./MotionPrimitives";

type Stats = {
  githubProfile: { publicRepos: number; followers: number } | null;
  githubRepos: { name: string; htmlUrl: string; language: string }[];
  leetcode: {
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
  } | null;
};

export default function StatsDashboard() {
  const [data, setData] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const fetchStats = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch("/api/stats", { signal, cache: "no-store" });
      if (!response.ok) throw Error("Statistics unavailable");
      const next = (await response.json()) as Stats;
      setData(next);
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

  const github = data?.githubProfile;
  const leetcode = data?.leetcode;
  const lcTotal = leetcode?.totalSolved || 0;

  return (
    <>
      <div className="section-heading activity-heading">
        <div>
          <p className="eyebrow section-label">
            <span /> 05 / LIVE TELEMETRY
          </p>
          <h2 className="section-title">
            Code &amp; <span className="gradient-text">momentum.</span>
          </h2>
          <p className="section-lead">
            Live GitHub and LeetCode statistics from the server endpoint, paired with an
            interactive CLI below.
          </p>
        </div>
        <button
          type="button"
          className="button button-secondary refresh-button"
          onClick={() => {
            setLoading(true);
            setFailed(false);
            void fetchStats();
          }}
          disabled={loading}
        >
          <RefreshCw size={17} className={loading ? "spinning" : ""} />
          {loading ? "Loading…" : "Refresh stats"}
        </button>
      </div>

      <div className="activity-grid" aria-busy={loading}>
        <article className="surface stats-card">
          <div className="stats-head">
            <span className="stats-icon">
              <Github size={25} />
            </span>
            <div>
              <h3>GitHub</h3>
              <p>@Dinesh2k06</p>
            </div>
            <a
              href="https://github.com/Dinesh2k06"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub"
            >
              <ArrowUpRight size={22} />
            </a>
          </div>

          <div className="metric-grid">
            <div>
              <strong>
                {loading ? (
                  <span className="skeleton-num" aria-hidden="true" />
                ) : github ? (
                  <AnimatedNumber value={github.publicRepos} />
                ) : (
                  "—"
                )}
              </strong>
              <span>Public repositories</span>
            </div>
            <div>
              <strong>
                {loading ? (
                  <span className="skeleton-num" aria-hidden="true" />
                ) : github ? (
                  <AnimatedNumber value={github.followers} />
                ) : (
                  "—"
                )}
              </strong>
              <span>Followers</span>
            </div>
          </div>

          <div className="recent-repos">
            {loading ? (
              <div className="skeleton-stack" aria-hidden="true">
                <span className="skeleton-line" />
                <span className="skeleton-line" />
                <span className="skeleton-line short" />
              </div>
            ) : data?.githubRepos?.length ? (
              data.githubRepos.slice(0, 3).map((repo) => (
                <a key={repo.name} href={repo.htmlUrl} rel="noopener noreferrer" target="_blank">
                  <GitBranch size={15} />
                  <span>{repo.name}</span>
                  <small>{repo.language}</small>
                  <ArrowUpRight size={14} />
                </a>
              ))
            ) : (
              <p className="muted">
                Recent repositories currently unavailable. View the GitHub profile for the latest
                activity.
              </p>
            )}
          </div>
        </article>

        <article className="surface stats-card">
          <div className="stats-head">
            <span className="stats-icon leetcode">
              <Braces size={25} />
            </span>
            <div>
              <h3>LeetCode</h3>
              <p>@Dinesh__2006</p>
            </div>
            <a
              href="https://leetcode.com/u/Dinesh__2006/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open LeetCode"
            >
              <ArrowUpRight size={22} />
            </a>
          </div>

          <div className="leetcode-metric">
            <strong>
              {loading ? (
                <span className="skeleton-num" aria-hidden="true" />
              ) : leetcode ? (
                <AnimatedNumber value={leetcode.totalSolved} />
              ) : (
                "—"
              )}
            </strong>
            <span>Problems solved</span>
          </div>

          {loading ? (
            <div className="skeleton-stack" aria-hidden="true" style={{ marginTop: 17 }}>
              <span className="skeleton-line" />
              <span className="skeleton-line" />
              <span className="skeleton-line" />
            </div>
          ) : leetcode ? (
            <>
              {lcTotal > 0 && (
                <div className="difficulty-stacked" aria-hidden="true">
                  <span
                    className="easy"
                    style={{ width: `${(leetcode.easySolved / lcTotal) * 100}%` }}
                  />
                  <span
                    className="medium"
                    style={{ width: `${(leetcode.mediumSolved / lcTotal) * 100}%` }}
                  />
                  <span
                    className="hard"
                    style={{ width: `${(leetcode.hardSolved / lcTotal) * 100}%` }}
                  />
                </div>
              )}
              <div className="difficulty-list">
                {(
                  [
                    ["Easy", leetcode.easySolved, "easy"],
                    ["Medium", leetcode.mediumSolved, "medium"],
                    ["Hard", leetcode.hardSolved, "hard"],
                  ] as const
                ).map(([label, value, level]) => (
                  <div key={label}>
                    <span>{label}</span>
                    <div className="difficulty-track">
                      <span
                        className={level}
                        style={{ width: `${lcTotal ? (value / lcTotal) * 100 : 0}%` }}
                      />
                    </div>
                    <strong>
                      <AnimatedNumber value={value} />
                    </strong>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="muted" style={{ marginTop: 14 }}>
              Live problem counts are currently unavailable. Open the LeetCode profile to see
              current stats.
            </p>
          )}
        </article>
      </div>

      <p className="activity-status" role="status">
        {loading
          ? "Fetching live statistics…"
          : failed
            ? "Could not reach the stats service. Try refreshing."
            : github && leetcode
              ? "Live profile data loaded."
              : github || leetcode
                ? "Some live statistics are unavailable."
                : "Statistics are temporarily unavailable."}
      </p>
    </>
  );
}
