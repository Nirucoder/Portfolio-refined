"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, GraduationCap } from "lucide-react";
import { config } from "@/data/config";

export default function PeopleSection() {
  return (
    <section
      id="people"
      className="bg-[#111111] py-16 md:py-24 px-5 md:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-white/45 mb-5">
          People · Just Me
        </p>

        {/* Concise editorial bio — zero external credits */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-[1.22] text-white">
          Hi! I&apos;m <span className="text-[#FE7D84]">{config.author}</span>, a
          second-year <span className="text-[#38cdfa]">CS &amp; AI/ML</span>{" "}
          student at SRMIST.
        </h2>

        <p className="font-display text-2xl sm:text-3xl md:text-4xl leading-[1.28] text-white/80 mt-6">
          I build fast <span className="text-[#FE7D84]">computer vision</span>{" "}
          pipelines, <span className="text-[#38cdfa]">LLM-assisted</span>{" "}
          research tools, and practical full-stack apps.
        </p>

        {/* Compact personal metadata chips — no CGPA */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs md:text-sm text-white/75">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03]">
            <GraduationCap className="w-3.5 h-3.5 text-[#38cdfa]" />
            {config.education}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03]">
            <MapPin className="w-3.5 h-3.5 text-[#FE7D84]" />
            {config.location}
          </span>
          <span className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03]">
            {config.languages.join(" · ")}
          </span>
        </div>

        {/* Clean action pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="#contact"
            className="px-5 py-2.5 rounded-full bg-[#FC626A] text-[#111111] text-sm font-semibold hover:bg-[#FE7D84] transition-colors"
          >
            Say hello
          </Link>
          <a
            href={config.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-[#111111] transition-colors"
          >
            GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={config.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-[#111111] transition-colors"
          >
            LinkedIn
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={config.social.codolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-[#111111] transition-colors"
          >
            Codolio
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href={config.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-[#111111] transition-colors"
          >
            LeetCode
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
