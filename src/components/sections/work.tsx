"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, Github } from "lucide-react";
import projects, { Project, ProjectFilterCategory } from "@/data/projects";

const FILTERS: { key: "All" | ProjectFilterCategory; label: string }[] = [
  { key: "All", label: "All" },
  { key: "ML", label: "AI / ML" },
  { key: "Web", label: "Full-Stack" },
  { key: "Data", label: "Data" },
];

function VectorPreview({ variant }: { variant?: Project["visualVariant"] }) {
  if (variant === "drishti") {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full bg-[#111318]" aria-hidden="true">
        <path d="M0 128h320M0 154h320" stroke="#262b38" strokeWidth="2" />
        <g fill="none" stroke="#FC626A" strokeWidth="2">
          <rect x="52" y="70" width="44" height="52" rx="4" />
          <rect x="138" y="54" width="44" height="52" rx="4" />
          <rect x="220" y="84" width="44" height="52" rx="4" />
        </g>
        <g fill="#FC626A" fontSize="10" fontFamily="monospace">
          <text x="52" y="64">person 0.94</text>
          <text x="138" y="48">person 0.91</text>
          <text x="220" y="78">person 0.88</text>
        </g>
        <circle cx="276" cy="36" r="14" fill="#38cdfa" fillOpacity="0.2" stroke="#38cdfa" strokeWidth="1.5" />
        <circle cx="276" cy="36" r="4" fill="#38cdfa" />
      </svg>
    );
  }
  if (variant === "crisis") {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full bg-[#111318]" aria-hidden="true">
        <path
          d="M0 64C70 40 110 95 165 72S260 40 320 82M0 125C75 105 130 145 200 122S270 110 320 132"
          stroke="#262b38"
          strokeWidth="10"
          fill="none"
        />
        <path
          d="M44 134L116 90L178 102L252 46"
          stroke="#38cdfa"
          strokeWidth="3"
          strokeDasharray="6 5"
          fill="none"
        />
        {[
          [44, 134, "#43d6a0"],
          [116, 90, "#43d6a0"],
          [178, 102, "#F6BA53"],
          [252, 46, "#FC626A"],
        ].map(([cx, cy, color], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="9" fill={color as string} />
            <circle cx={cx} cy={cy} r="3.5" fill="#111318" />
          </g>
        ))}
      </svg>
    );
  }
  if (variant === "explain") {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full bg-[#111318]" aria-hidden="true">
        <path d="M160 18v144" stroke="#334155" strokeWidth="1.5" />
        {[
          [94, "#43d6a0"],
          [68, "#43d6a0"],
          [44, "#43d6a0"],
          [-34, "#FC626A"],
          [-58, "#FC626A"],
          [-82, "#FC626A"],
          [26, "#38cdfa"],
        ].map(([w, col], i) => {
          const val = w as number;
          const x = val > 0 ? 160 : 160 + val;
          return (
            <rect
              key={i}
              x={x}
              y={26 + i * 19}
              width={Math.abs(val)}
              height={11}
              rx={3}
              fill={col as string}
            />
          );
        })}
        <text x="16" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">
          SHAP impact
        </text>
      </svg>
    );
  }
  return (
    <div className="w-full h-full bg-[#111318] flex items-center justify-center text-white/40 text-xs font-mono">
      Preview
    </div>
  );
}

function renderDescription(description: string) {
  return description.split(/(\[\[[^\]]+\]\])/g).map((part, index) => {
    if (part.startsWith("[[") && part.endsWith("]]")) {
      return (
        <span
          key={index}
          className="font-semibold text-[var(--project-metric)]"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

export default function WorkSection() {
  const [filter, setFilter] = useState<"All" | ProjectFilterCategory>("All");
  const [openCardId, setOpenCardId] = useState<string | null>(null);
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: none)");
    const updateTouchMode = () => setIsTouch(hoverQuery.matches);
    updateTouchMode();
    hoverQuery.addEventListener("change", updateTouchMode);
    return () => hoverQuery.removeEventListener("change", updateTouchMode);
  }, []);

  useEffect(() => {
    if (!isTouch || !openCardId) return;

    const closeOnOutsideTap = (event: PointerEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest("[data-project-card]")
      ) {
        return;
      }

      setOpenCardId(null);
      document
        .querySelector<HTMLElement>("[data-project-card]:focus-within")
        ?.querySelector("button")
        ?.blur();
    };

    document.addEventListener("pointerdown", closeOnOutsideTap);
    return () => document.removeEventListener("pointerdown", closeOnOutsideTap);
  }, [isTouch, openCardId]);

  const featuredProjects = projects.filter(
    (p) => p.featured && (filter === "All" || p.filterGroup === filter)
  );

  return (
    <section
      id="work"
      className="bg-[#2c2c30] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
              crafted with <span className="text-[#FC626A]">love</span>.
            </h2>
            <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
              selected AI/ML &amp; full-stack builds
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? "bg-white text-[#111111]"
                      : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project cards with hover and focus details */}
        <div className="bg-[var(--project-card-bg)] rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => {
              const panelOpen =
                openCardId === project.id || focusedCardId === project.id;
              const linksTabbable = !isTouch || panelOpen;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  data-project-card
                  data-open={openCardId === project.id}
                  onClick={(event) => {
                    if (!isTouch) return;
                    if (
                      event.target instanceof Element &&
                      event.target.closest("a")
                    ) {
                      return;
                    }
                    const closing = openCardId === project.id;
                    setOpenCardId(closing ? null : project.id);
                    if (closing) {
                      event.currentTarget.querySelector("button")?.blur();
                    }
                  }}
                  onFocus={() => setFocusedCardId(project.id)}
                  onBlur={(event) => {
                    const nextTarget = event.relatedTarget;
                    if (
                      !(nextTarget instanceof Node) ||
                      !event.currentTarget.contains(nextTarget)
                    ) {
                      setFocusedCardId((current) =>
                        current === project.id ? null : current
                      );
                    }
                  }}
                  className="project-card group relative flex h-[440px] w-full overflow-hidden rounded-xl border border-[var(--project-card-border)] bg-[var(--project-card-bg)] shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
                >
                  <button
                    type="button"
                    aria-label={`${project.title} project details`}
                    aria-expanded={panelOpen}
                    aria-controls={`project-details-${project.id}`}
                    className="absolute inset-0 z-0 w-full text-left"
                  >
                    <div className="project-card-image absolute inset-0 transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-105">
                      {project.hasRealScreenshot ? (
                        <Image
                          src={project.src}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-top"
                        />
                      ) : (
                        <VectorPreview variant={project.visualVariant} />
                      )}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 flex h-[38%] flex-col justify-center gap-2 border-t border-[var(--project-card-border)] bg-[var(--project-card-bg)] px-5 py-4">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h3 className="font-display text-2xl tracking-tight text-[var(--project-card-title)]">
                          {project.title}
                        </h3>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--project-card-muted)]">
                          {project.year}
                        </span>
                      </div>

                      <p className="line-clamp-1 text-sm leading-relaxed text-[var(--project-card-muted)]">
                        {project.tagline}
                      </p>
                    </div>
                  </button>

                  <div
                    id={`project-details-${project.id}`}
                    aria-hidden={isTouch && !panelOpen}
                    className="project-detail-panel absolute inset-x-0 bottom-0 z-10 flex h-[88%] translate-y-full flex-col gap-3 overflow-y-auto rounded-b-xl border-t border-[var(--project-github-border)] bg-[var(--project-panel)] p-5 text-[var(--project-panel-text)] opacity-0 backdrop-blur-md transition-[transform,opacity] duration-300 ease-out [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
                  >
                    <p className="text-[13px] leading-5 text-[var(--project-panel-description)]">
                      {renderDescription(project.description)}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[var(--project-panel-tag)] px-2.5 py-1 text-xs font-medium text-[var(--project-panel-text)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex shrink-0 flex-wrap gap-2 pt-1">
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={linksTabbable ? 0 : -1}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--project-accent)] px-3 py-2 text-xs font-semibold text-[var(--project-accent-ink)] transition-colors hover:bg-[var(--project-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--project-accent)]"
                        >
                          Live demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={linksTabbable ? 0 : -1}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--project-github-border)] px-3 py-2 text-xs font-semibold text-[var(--project-panel-text)] transition-colors hover:border-[var(--project-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--project-accent)]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.links.caseStudy && (
                        <a
                          href={project.links.caseStudy}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={linksTabbable ? 0 : -1}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--project-github-border)] px-3 py-2 text-xs font-semibold text-[var(--project-panel-text)] transition-colors hover:border-[var(--project-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--project-accent)]"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Case study
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
