"use client";

import React from "react";
import { motion } from "motion/react";
import { SKILL_GROUPS, SKILLS } from "@/data/constants";
import Interactive3DScene from "@/components/ui/interactive-3d-scene";

const ACCENT_BORDER: Record<"cyan" | "coral" | "gold", string> = {
  cyan: "border-[#38cdfa]/60 text-[#38cdfa]",
  coral: "border-[#FE7D84]/60 text-[#FE7D84]",
  gold: "border-[#F6BA53]/60 text-[#F6BA53]",
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-[#222222] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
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

        <div className="space-y-10 relative z-10">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: groupIdx * 0.08 }}
            >
              <h3
                className={`inline-block text-sm md:text-base font-semibold tracking-wide px-3.5 py-1.5 rounded-lg border-2 mb-5 ${ACCENT_BORDER[group.accent]}`}
              >
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.items.map((key) => {
                  const skill = SKILLS[key];
                  return (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2.5 bg-white text-[#111111] rounded-xl px-3.5 py-2.5 shadow-sm hover:-translate-y-0.5 transition-transform"
                    >
                      <img
                        src={skill.icon}
                        alt={skill.label}
                        className="w-6 h-6 object-contain shrink-0"
                        loading="lazy"
                      />
                      <span className="text-sm font-semibold tracking-tight">
                        {skill.label}
                      </span>
                    </div>
                  );
                })}

                {group.extraBadges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center bg-white/10 border border-white/15 text-white rounded-xl px-3.5 py-2.5 text-sm font-medium"
                  >
                    {badge}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
