"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  EXPERIENCE,
  Experience,
  ExperienceCategory,
  SKILLS,
  SkillNames,
} from "@/data/constants";
import Tilt3D from "@/components/ui/tilt-3d";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const TABS: { key: "all" | ExperienceCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "internships", label: "Internships" },
  { key: "research", label: "Research" },
  { key: "academia", label: "Academia" },
];

function CompanyLogo({ company, className = "w-5 h-5" }: { company: string; className?: string }) {
  switch (company) {
    case "SpazorLabs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#FC626A" strokeWidth="1.8" />
          <path d="M9 10.5L15 8.5L11 13.5L15 15.5" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "UROP, SRMIST":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#38cdfa" strokeWidth="1.6" />
          <path d="M8 9.5V13C8 15.2 9.8 16.8 12 16.8C14.2 16.8 16 15.2 16 13V9.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="7.5" r="1.2" fill="#38cdfa" />
        </svg>
      );
    case "EvoDoc":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="#43d6a0" strokeWidth="1.7" />
          <path d="M12 7.5V16.5M7.5 12H16.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Foresight Research Group":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3.5 17L9.5 8.5L13.5 13.5L16.5 10L20.5 17H3.5Z" stroke="#F6BA53" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="16.5" cy="6.5" r="1.5" fill="#ffffff" />
        </svg>
      );
    case "SRM Insider":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#38cdfa" strokeWidth="1.6" />
          <path d="M8.5 15.5L12 8.5L15.5 15.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="14" r="1" fill="#38cdfa" />
        </svg>
      );
    case "Team Envision":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M3 12C5.5 7.8 8.5 6 12 6C15.5 6 18.5 7.8 21 12C18.5 16.2 15.5 18 12 18C8.5 18 5.5 16.2 3 12Z" stroke="#FE7D84" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="2.6" fill="#ffffff" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 7L12 17L18 7" stroke="#F6BA53" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="7" r="1.5" fill="#ffffff" />
        </svg>
      );
  }
}

function formatDateRange(exp: Experience) {
  return exp.endDate !== exp.startDate
    ? `${exp.startDate} – ${exp.endDate}`
    : exp.startDate;
}

export default function MoreWorkSection() {
  const [activeTab, setActiveTab] = useState<"all" | ExperienceCategory>("all");
  const [selectedExp, setSelectedExp] = useState<Experience | null>(null);

  const visibleExperience =
    activeTab === "all"
      ? EXPERIENCE
      : EXPERIENCE.filter((exp) => exp.category === activeTab);

  return (
    <section
      id="experience"
      className="bg-[#18181d] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-left md:text-center"
        >
          <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            my <span className="text-[#F6BA53]">experience</span>.
          </h2>
          <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
            research, leadership &amp; engineering internships
          </p>

          {/* Category filter tabs */}
          <div
            className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#12131a] p-1"
            role="tablist"
            aria-label="Filter experience by category"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-[#F6BA53] text-[#111111] font-semibold"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Fast-scanning vertical timeline with company logos & Active badges */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/15"
          />

          <div className="space-y-8 md:space-y-10">
            {visibleExperience.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              const dateText = formatDateRange(exp);

              const cardButton = (
                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cdfa] rounded-2xl"
                >
                  <Tilt3D
                    maxTilt={5}
                    glareColor="rgba(56, 205, 250, 0.12)"
                    className="rounded-2xl border border-white/10 bg-[#12131a]/95 overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.4)] hover:border-white/30 transition-colors"
                  >
                    <div
                      className={`p-5 sm:p-6 ${
                        isLeft ? "md:text-right" : "md:text-left"
                      } text-left`}
                    >
                      {/* Title & Company on top */}
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                          <CompanyLogo company={exp.company} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-sans font-bold text-lg sm:text-xl text-white tracking-tight truncate">
                            {exp.title}
                          </h3>
                          <p className="text-sm font-medium text-white/65 truncate">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      {/* Scannable 1-line summary */}
                      <p className="mt-3 text-xs sm:text-sm text-white/60 line-clamp-1">
                        {exp.summary}
                      </p>

                      {/* Dates & Active badge below */}
                      <div
                        className={`mt-3.5 flex flex-wrap items-center gap-2 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        <span className="font-mono text-xs text-white/80 bg-white/[0.06] border border-white/10 px-3 py-1 rounded-full">
                          {dateText}
                        </span>
                        {exp.active && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#43d6a0] bg-[#43d6a0]/10 border border-[#43d6a0]/25 px-2.5 py-0.5 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#43d6a0]" />
                            Active
                          </span>
                        )}
                        <ArrowUpRight className="w-3.5 h-3.5 text-white/50 ml-1" />
                      </div>
                    </div>
                  </Tilt3D>
                </button>
              );

              return (
                <motion.div
                  key={`${activeTab}-${exp.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12 pl-14 md:pl-0"
                >
                  {/* Company logo node on spine */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#12131a] border-2 flex items-center justify-center shadow-md ${
                      exp.active
                        ? "border-[#43d6a0]/75"
                        : "border-white/20"
                    }`}
                  >
                    <CompanyLogo company={exp.company} className="w-5 h-5" />
                  </div>

                  {isLeft ? (
                    <>
                      <div className="md:pr-4">{cardButton}</div>
                      <div className="hidden md:block" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" />
                      <div className="md:pl-4">{cardButton}</div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Experience Detail Modal */}
      <Dialog
        open={Boolean(selectedExp)}
        onOpenChange={(open) => {
          if (!open) setSelectedExp(null);
        }}
      >
        <DialogContent className="bg-[#14151c] border-white/15 text-white sm:max-w-lg">
          {selectedExp && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs text-[#F6BA53] bg-[#F6BA53]/10 border border-[#F6BA53]/25 px-3 py-1 rounded-full">
                    {formatDateRange(selectedExp)}
                  </span>
                  {selectedExp.active && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#43d6a0] bg-[#43d6a0]/10 border border-[#43d6a0]/25 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#43d6a0]" />
                      Active
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                    <CompanyLogo company={selectedExp.company} className="w-5 h-5" />
                  </div>
                  <div>
                    <DialogTitle className="font-display text-3xl text-white">
                      {selectedExp.title}
                    </DialogTitle>
                    <p className="text-sm font-medium text-[#38cdfa]">
                      {selectedExp.company}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <ul className="mt-2 space-y-2.5 text-sm text-white/80 leading-relaxed">
                {selectedExp.description.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="text-[#38cdfa] text-xs mt-1 shrink-0"
                      aria-hidden="true"
                    >
                      ▶
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {selectedExp.skills.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedExp.skills.map((skillKey) => {
                    const skill = SKILLS[skillKey as SkillNames];
                    if (!skill) return null;
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-medium text-white"
                      >
                        <img
                          src={skill.icon}
                          alt={skill.label}
                          className="w-4 h-4 object-contain"
                        />
                        {skill.label}
                      </span>
                    );
                  })}
                </div>
              )}

              {selectedExp.link && (
                <div className="mt-5 pt-4 border-t border-white/10">
                  <a
                    href={selectedExp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#38cdfa] text-[#111111] text-xs font-semibold hover:bg-[#51CDE7] transition-colors"
                  >
                    View Research Abstract
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
