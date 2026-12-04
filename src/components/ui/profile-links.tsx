"use client";

import React from "react";
import { SiGithub, SiLeetcode, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import { cn } from "@/lib/utils";

function CodolioIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 7l-4 5 4 5" />
      <path d="M16 7l4 5-4 5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

const LINKS = [
  {
    name: "LinkedIn",
    href: config.social.linkedin,
    icon: SiLinkedin,
    hoverColor: "hover:text-[#51CDE7] hover:border-[#51CDE7]/50",
  },
  {
    name: "X",
    href: config.social.twitter,
    icon: SiX,
    hoverColor: "hover:text-white hover:border-white/50",
  },
  {
    name: "Codolio",
    href: config.social.codolio,
    icon: CodolioIcon,
    hoverColor: "hover:text-[#F6BA53] hover:border-[#F6BA53]/50",
  },
  {
    name: "LeetCode",
    href: config.social.leetcode,
    icon: SiLeetcode,
    hoverColor: "hover:text-[#FFA116] hover:border-[#FFA116]/50",
  },
  {
    name: "GitHub",
    href: config.social.github,
    icon: SiGithub,
    hoverColor: "hover:text-[#38cdfa] hover:border-[#38cdfa]/50",
  },
];

interface ProfileLinksProps {
  compact?: boolean;
  className?: string;
}

export default function ProfileLinks({
  compact = false,
  className,
}: ProfileLinksProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {LINKS.map(({ name, href, icon: Icon, hoverColor }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className={cn(
            "inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-all hover:bg-white/10 hover:-translate-y-0.5",
            compact ? "w-8 h-8" : "w-10 h-10",
            hoverColor
          )}
        >
          <Icon className={compact ? "w-3.5 h-3.5" : "w-4 h-4"} />
        </a>
      ))}
    </div>
  );
}
