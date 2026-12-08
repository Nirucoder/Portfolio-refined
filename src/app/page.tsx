"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import HeroSection from "@/components/sections/hero";
import PeopleSection from "@/components/sections/people";
import SkillsSection from "@/components/sections/skills";
import WorkSection from "@/components/sections/work";
import MoreWorkSection from "@/components/sections/more-work";
import EducationSection from "@/components/sections/education";
import CommunityCredentialsSection from "@/components/sections/community-credentials";
import CodingStatsSection from "@/components/sections/coding-stats";
import ContactSection from "@/components/sections/contact";

export default function MainPage() {
  return (
    <SmoothScroll>
      <main className="bg-[#111111] text-white">
        <HeroSection />
        <PeopleSection />
        <SkillsSection />
        <WorkSection />
        <MoreWorkSection />
        <EducationSection />
        <CommunityCredentialsSection />
        <CodingStatsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}
