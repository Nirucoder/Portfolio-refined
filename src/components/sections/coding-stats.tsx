"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Flame, Calendar, RefreshCw } from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { config } from "@/data/config";
import Tilt3D from "@/components/ui/tilt-3d";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type CodingStatsResponse = {
  github: {
    username: string;
    total: number;
    publicRepos: number;
    contributions: ContributionDay[];
  } | null;
  leetcode: {
    username: string;
    totalSolved: number;
    easy: number;
    medium: number;
    hard: number;
    streak: number;
    totalActiveDays: number;
    ranking: number | null;
  } | null;
};

const LEVEL_COLORS: Record<number, string> = {
  0: "bg-white/[0.06]",
  1: "bg-[#155e49]",
  2: "bg-[#1e8768]",
  3: "bg-[#2bb489]",
  4: "bg-[#43d6a0]",
};

export default function CodingStatsSection() {
  const [stats, setStats] = useState<CodingStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const inFlightRef = useRef(false);
  const lastRefreshAtRef = useRef(0);

  const refreshStats = useCallback(async (force = false) => {
    if (
      inFlightRef.current ||
      (!force && Date.now() - lastRefreshAtRef.current < 60_000)
    ) {
      return;
    }

    inFlightRef.current = true;
    setRefreshing(true);
    try {
      const response = await fetch("/api/coding-stats", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Coding stats request failed (${response.status})`);
      }

      const data: CodingStatsResponse = await response.json();
      setStats(data);
      lastRefreshAtRef.current = Date.now();
    } catch (error) {
      console.error("Could not refresh coding stats.", error);
    } finally {
      inFlightRef.current = false;
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const refreshWhenVisible = () => {
      if (!document.hidden) void refreshStats();
    };

    void refreshStats(true);
    const intervalId = window.setInterval(() => {
      void refreshStats();
    }, 5 * 60 * 1000);
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [refreshStats]);

  // Group daily contributions into 7-row week columns (last 52 weeks)
  const weeks = useMemo(() => {
    const days = stats?.github?.contributions ?? [];
    if (!days.length) return [];
    const recent = days.slice(-364);
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < recent.length; i += 7) {
      cols.push(recent.slice(i, i + 7));
    }
    return cols;
  }, [stats?.github?.contributions]);

  const lc = stats?.leetcode;
  const gh = stats?.github;
  const totalSolved = lc?.totalSolved ?? 0;

  return (
    <section
      id="coding"
      className="bg-[#18181d] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-left md:text-center"
        >
          <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            consistent by <span className="text-[#43d6a0]">default</span>.
          </h2>
          <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
            live GitHub commits &amp; LeetCode problem solving
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* GitHub Contribution Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.04 }}
            className="lg:col-span-7 flex"
          >
            <Tilt3D
              maxTilt={4}
              glareColor="rgba(67, 214, 160, 0.12)"
              className="w-full rounded-2xl border border-white/10 bg-[#12131a] p-6 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.35)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white">
                      <SiGithub className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-white">
                        GitHub Activity
                      </h3>
                      <p className="text-xs font-mono text-white/55">
                        @{config.githubUsername}
                        {gh ? ` · ${gh.publicRepos} public repos` : ""}
                      </p>
                    </div>
                  </div>

                  <a
                    href={config.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#43d6a0] hover:underline"
                  >
                    View GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Contribution Grid */}
                {loading ? (
                  <div className="h-[116px] rounded-xl bg-white/[0.04] animate-pulse" />
                ) : weeks.length > 0 ? (
                  <div className="overflow-x-auto pb-1">
                    <div className="inline-flex gap-[3px] min-w-full">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[3px]">
                          {week.map((day) => (
                            <div
                              key={day.date}
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              title={`${day.count} contributions on ${day.date}`}
                              className={`w-[10px] h-[10px] rounded-[2px] transition-transform hover:scale-125 ${
                                LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-6 text-sm text-white/60">
                    Unable to reach GitHub right now — view live contributions directly on{" "}
                    <a
                      href={config.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#43d6a0] underline"
                    >
                      GitHub
                    </a>
                    .
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-white/75 font-medium">
                  {hoveredDay ? (
                    <>
                      <span className="font-mono text-[#43d6a0]">
                        {hoveredDay.count}
                      </span>{" "}
                      contributions on {hoveredDay.date}
                    </>
                  ) : gh ? (
                    <>
                      <span className="font-display text-2xl text-[#43d6a0] mr-1.5 align-middle">
                        {gh.total}
                      </span>
                      contributions in the last year
                    </>
                  ) : (
                    "Last 12 months"
                  )}
                </span>

                <div className="flex items-center gap-1.5 text-white/50">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <span
                      key={lvl}
                      className={`w-2.5 h-2.5 rounded-[2px] ${LEVEL_COLORS[lvl]}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </Tilt3D>
          </motion.div>

          {/* LeetCode Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 flex"
          >
            <Tilt3D
              maxTilt={4}
              glareColor="rgba(255, 161, 22, 0.14)"
              className="w-full rounded-2xl border border-white/10 bg-[#12131a] p-6 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.35)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FFA116]/12 border border-[#FFA116]/25 flex items-center justify-center text-[#FFA116]">
                      <SiLeetcode className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg text-white">
                        LeetCode
                      </h3>
                      <p className="text-xs font-mono text-white/55">
                        @{lc?.username ?? "Nirattay"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void refreshStats(true)}
                      disabled={refreshing}
                      aria-label="Refresh coding stats"
                      title="Refresh coding stats"
                      className="inline-flex items-center justify-center rounded-full p-1.5 text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white disabled:cursor-wait disabled:opacity-60"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${
                          refreshing ? "animate-spin" : ""
                        }`}
                      />
                    </button>
                    <a
                      href={config.social.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFA116] hover:underline"
                    >
                      View Profile
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {loading ? (
                  <div className="h-[116px] rounded-xl bg-white/[0.04] animate-pulse" />
                ) : lc ? (
                  <>
                    <div className="flex items-baseline justify-between gap-4 mb-5">
                      <div>
                        <span className="font-display text-5xl text-white">
                          {lc.totalSolved}
                        </span>
                        <span className="text-xs text-white/55 ml-2">
                          problems solved
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFA116]/12 text-[#FFA116] border border-[#FFA116]/25">
                          <Flame className="w-3 h-3" />
                          {lc.streak}d streak
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] text-white/75 border border-white/10">
                          <Calendar className="w-3 h-3" />
                          {lc.totalActiveDays}d
                        </span>
                      </div>
                    </div>

                    {/* Difficulty bars */}
                    <div className="space-y-2.5">
                      {[
                        { label: "Easy", count: lc.easy, color: "#43d6a0" },
                        { label: "Medium", count: lc.medium, color: "#F6BA53" },
                        { label: "Hard", count: lc.hard, color: "#FC626A" },
                      ].map((row) => {
                        const pct =
                          totalSolved > 0
                            ? Math.max(4, Math.round((row.count / totalSolved) * 100))
                            : 0;
                        return (
                          <div key={row.label} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-white/70">{row.label}</span>
                              <span className="font-mono text-white font-semibold">
                                {row.count}
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-700"
                                style={{
                                  width: `${pct}%`,
                                  backgroundColor: row.color,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-6 text-sm text-white/60">
                    Unable to reach LeetCode right now — view stats on{" "}
                    <a
                      href={config.social.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFA116] underline"
                    >
                      LeetCode
                    </a>{" "}
                    or{" "}
                    <a
                      href={config.social.codolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#38cdfa] underline"
                    >
                      Codolio
                    </a>
                    .
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/55">Unified DSA &amp; CP tracker</span>
                <a
                  href={config.social.codolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#38cdfa] hover:underline"
                >
                  Codolio Profile
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </Tilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
