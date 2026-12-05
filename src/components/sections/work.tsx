"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import projects, { Project, ProjectFilterCategory } from "@/data/projects";
import Tilt3D from "@/components/ui/tilt-3d";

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

export default function WorkSection() {
  const [filter, setFilter] = useState<"All" | ProjectFilterCategory>("All");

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
          initial={{ opacity: 0, y: 16 }}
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

        {/* White gallery container with interactive 3D tilt cards */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex"
              >
                <Tilt3D
                  maxTilt={7}
                  glareColor="rgba(56, 205, 250, 0.14)"
                  className="group rounded-xl border border-black/10 bg-[#f8f9fb] overflow-hidden flex flex-col w-full shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition-shadow"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111318] border-b border-black/10">
                    {project.hasRealScreenshot ? (
                      <Image
                        src={project.src}
                        alt={`${project.title} preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <VectorPreview variant={project.visualVariant} />
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1 text-[#111111]">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-display text-2xl tracking-tight text-[#111111]">
                        {project.title}
                      </h3>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-black/50">
                        {project.year}
                      </span>
                    </div>

                    <p className="text-sm text-black/70 leading-relaxed mb-4">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-black/[0.06] text-black/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-2 flex items-center gap-4 text-sm font-semibold">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#111111] hover:text-[#FC626A] transition-colors"
                        >
                          Live
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-black/70 hover:text-[#111111] transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </Tilt3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
