"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { config } from "@/data/config";
import { HERO_STATS } from "@/data/constants";
import Tilt3D from "@/components/ui/tilt-3d";
import Interactive3DScene from "@/components/ui/interactive-3d-scene";
import ProfileLinks from "@/components/ui/profile-links";

const MARQUEE_SKILLS = [
  { label: "PyTorch", dot: "#FC626A" },
  { label: "Computer Vision", dot: "#38cdfa" },
  { label: "LLMs & RAG", dot: "#F6BA53" },
  { label: "FastAPI", dot: "#FC626A" },
  { label: "YOLOv8", dot: "#38cdfa" },
  { label: "Next.js", dot: "#F6BA53" },
  { label: "Python", dot: "#FC626A" },
  { label: "TypeScript", dot: "#38cdfa" },
  { label: "OpenCV", dot: "#F6BA53" },
  { label: "PostgreSQL", dot: "#FC626A" },
  { label: "SHAP", dot: "#38cdfa" },
  { label: "React", dot: "#F6BA53" },
];

const BADGE_STATES = [
  { text: "AI/ML · Vision · LLMs", color: "#38cdfa" },
  { text: "95%+ MedClassify", color: "#FC626A" },
  { text: "70B Clinical RAG", color: "#F6BA53" },
  { text: "SRMIST CSE '29", color: "#43d6a0" },
];

export default function HeroSection() {
  const [badgeIdx, setBadgeIdx] = useState(0);
  const badge = BADGE_STATES[badgeIdx];

  return (
    <section
      id="home"
      className="relative bg-[#111111] pt-28 md:pt-36 pb-8 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Writing & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-xs md:text-sm uppercase tracking-[0.22em] text-white/55 font-medium mb-4"
            >
              AI/ML Developer · SRMIST CSE &apos;29
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] leading-[1.03] tracking-tight text-white"
            >
              I build AI systems that{" "}
              <span className="text-[#FE7D84]">see</span>,{" "}
              <span className="text-[#38cdfa]">read</span> &amp;{" "}
              <span className="text-[#F6BA53]">reason</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-white/65 max-w-xl leading-relaxed"
            >
              Computer Science student at SRMIST building computer vision
              pipelines, LLM-assisted research tools, and full-stack apps.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111111] text-sm font-semibold hover:bg-[#38cdfa] transition-colors"
              >
                View work
                <ArrowDownRight className="w-4 h-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:border-white/50 transition-colors"
              >
                Get in touch
              </Link>
              <ProfileLinks className="sm:ml-1" />
            </motion.div>
          </div>

          {/* Right: 3D Interactive Portrait + Ambient Three.js Orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            {/* Unboxed ambient 3D wireframe/particles behind and around the right side */}
            <div className="absolute -inset-16 sm:-inset-24 pointer-events-auto opacity-80">
              <Interactive3DScene
                className="w-full h-full"
                interactiveHint={false}
                compact
              />
            </div>

            <Tilt3D
              maxTilt={11}
              glareColor="rgba(56, 205, 250, 0.24)"
              onClick={() => setBadgeIdx((prev) => (prev + 1) % BADGE_STATES.length)}
              className="relative z-10 w-full max-w-[350px] h-[420px] sm:h-[440px] rounded-3xl overflow-hidden border border-white/20 bg-[#18181b] shadow-[0_24px_70px_rgba(56,205,250,0.18)] cursor-pointer"
            >
              <Image
                src="/assets/nirattay-portrait-hero.jpg"
                alt={config.author}
                width={1200}
                height={1500}
                priority
                className="w-full h-full object-cover object-top"
              />

              {/* Floating 3D foreground badge */}
              <div
                className="absolute bottom-4 left-4 right-4 flex items-center justify-center px-3.5 py-2 rounded-2xl bg-[#111111]/80 backdrop-blur-md border border-white/15 text-xs text-white"
                style={{ transform: "translateZ(30px)" }}
              >
                <span className="flex items-center gap-2 font-medium">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: badge.color }}
                  />
                  {badge.text}
                </span>
              </div>
            </Tilt3D>
          </motion.div>
        </div>

        {/* Scannable 3D metric strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 relative z-10"
        >
          {HERO_STATS.map((stat) => (
            <Tilt3D
              key={stat.label}
              maxTilt={8}
              glareColor="rgba(255, 255, 255, 0.1)"
              className="rounded-2xl border border-white/10 bg-[#18181b] px-4 py-4 text-left"
            >
              <div className="font-display text-2xl md:text-3xl text-[#38cdfa]">
                {stat.value}
              </div>
              <div className="text-xs text-white/60 mt-1">{stat.label}</div>
            </Tilt3D>
          ))}
        </motion.div>
      </div>

      {/* Kinetic skills marquee */}
      <div className="mt-12 md:mt-16 border-y border-white/10 py-4 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_SKILLS.map((item) => (
                <span
                  key={`${dup}-${item.label}`}
                  className="font-display text-4xl sm:text-6xl md:text-7xl tracking-tight text-white/90 mx-5"
                >
                  {item.label}{" "}
                  <span style={{ color: item.dot }}>·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
