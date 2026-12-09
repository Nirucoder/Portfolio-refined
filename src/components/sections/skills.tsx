"use client";

import React from "react";
import { motion } from "motion/react";
import {
  BrainCircuit,
  Braces,
  Database,
  PanelsTopLeft,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS, SKILLS } from "@/data/constants";
import Interactive3DScene from "@/components/ui/interactive-3d-scene";

const ACCENT_BORDER: Record<"cyan" | "coral" | "gold", string> = {
  cyan: "border-[#38cdfa]/20 bg-[#38cdfa]/[0.06] text-[#38cdfa]",
  coral: "border-[#FE7D84]/20 bg-[#FE7D84]/[0.06] text-[#FE7D84]",
  gold: "border-[#F6BA53]/20 bg-[#F6BA53]/[0.06] text-[#F6BA53]",
};

const GROUP_ICONS = [
  BrainCircuit,
  Sparkles,
  PanelsTopLeft,
  Database,
  Braces,
  Wrench,
];

const SKILL_ACCENT: Record<"cyan" | "coral" | "gold", string> = {
  cyan: "group-hover:border-[#38cdfa]/30",
  coral: "group-hover:border-[#FE7D84]/30",
  gold: "group-hover:border-[#F6BA53]/30",
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-[#111111] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 relative z-10"
          >
            <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
              Things I&apos;m <span className="text-[#38cdfa]">good</span> at.
            </h2>
            <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
              models, systems &amp; full-stack craft
            </p>
          </motion.div>

          {/* Free-floating unboxed 3D Neural Core */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[380px] h-[280px] md:h-[310px]">
              <Interactive3DScene
                className="w-full h-full"
                interactiveHint={false}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6 relative z-10">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: groupIdx * 0.08 }}
              className="group relative min-w-0 rounded-2xl border border-white/[0.08] bg-[#18181d] p-5 sm:p-7 shadow-[0_16px_40px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:border-white/15"
            >
              <div className="flex items-center gap-3.5 mb-6">
                <span
                  className={`inline-flex h-8 min-w-9 items-center justify-center rounded-md border px-2 text-xs font-mono font-semibold ${ACCENT_BORDER[group.accent]}`}
                >
                  {String(groupIdx + 1).padStart(2, "0")}
                </span>
                <h3 className="min-w-0 flex-1 font-sans text-lg sm:text-xl font-bold tracking-tight text-white">
                  {group.title}
                </h3>
                {React.createElement(GROUP_ICONS[groupIdx % GROUP_ICONS.length], {
                  "aria-hidden": true,
                  className: `h-6 w-6 shrink-0 ${
                    group.accent === "cyan"
                      ? "text-[#38cdfa]/65"
                      : group.accent === "coral"
                        ? "text-[#FE7D84]/65"
                        : "text-[#F6BA53]/65"
                  }`,
                })}
              </div>

              <div className="flex min-h-14 flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/[0.07] pt-5">
                {group.items.map((key) => {
                  const skill = SKILLS[key];
                  return (
                    <div
                      key={skill.name}
                      role="img"
                      aria-label={skill.label}
                      tabIndex={0}
                      className={`group/skill relative z-0 flex h-11 min-w-11 items-center justify-center rounded-lg border border-transparent px-2 transition-colors hover:z-20 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${SKILL_ACCENT[group.accent]}`}
                    >
                      <img
                        src={skill.icon}
                        alt=""
                        className="h-7 w-7 shrink-0 object-contain transition-transform group-hover/skill:scale-110"
                        loading="lazy"
                      />
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-[calc(100%+0.55rem)] left-1/2 z-30 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-white/10 bg-[#0b0b0d] px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-xl transition-all duration-150 group-hover/skill:translate-y-0 group-hover/skill:opacity-100 group-focus-visible/skill:translate-y-0 group-focus-visible/skill:opacity-100"
                      >
                        {skill.label}
                      </span>
                    </div>
                  );
                })}

                {group.extraBadges.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {group.extraBadges.map((badge) => (
                      <span
                        key={badge}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-white/65"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
