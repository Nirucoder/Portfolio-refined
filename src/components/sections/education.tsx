"use client";

import React from "react";
import { motion } from "motion/react";
import { GraduationCap, Award } from "lucide-react";
import { EDUCATION } from "@/data/constants";
import Tilt3D from "@/components/ui/tilt-3d";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#222222] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-left md:text-center"
        >
          <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
            my <span className="text-[#38cdfa]">education</span>.
          </h2>
          <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
            academic background &amp; milestones
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex"
            >
              <Tilt3D
                maxTilt={6}
                glareColor="rgba(56, 205, 250, 0.14)"
                className="w-full rounded-2xl border border-white/10 bg-[#17181f] p-6 flex flex-col justify-between shadow-[0_14px_36px_rgba(0,0,0,0.35)] hover:border-[#38cdfa]/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-9 h-9 rounded-xl bg-[#38cdfa]/12 border border-[#38cdfa]/25 flex items-center justify-center text-[#38cdfa]">
                      {edu.score ? (
                        <Award className="w-4 h-4" />
                      ) : (
                        <GraduationCap className="w-4 h-4" />
                      )}
                    </span>

                    <span className="font-mono text-xs text-white/75 bg-white/[0.06] border border-white/10 px-3 py-1 rounded-full">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-lg text-white leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-white/75 mt-1">{edu.degree}</p>
                  <p className="text-xs text-white/50 mt-1">{edu.detail}</p>
                </div>

                {edu.score && edu.scorePercent ? (
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-xs uppercase tracking-wider text-white/55 font-medium">
                        Score
                      </span>
                      <span className="font-display text-3xl text-[#38cdfa]">
                        {edu.score}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#38cdfa] to-[#43d6a0]"
                        style={{ width: `${edu.scorePercent}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-white/55 font-medium">
                      Status
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#43d6a0] bg-[#43d6a0]/10 border border-[#43d6a0]/25 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#43d6a0]" />
                      Pursuing
                    </span>
                  </div>
                )}
              </Tilt3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
