"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { config } from "@/data/config";
import ProfileLinks from "@/components/ui/profile-links";

const NAV_ITEMS = [
  { label: "People", href: "/#people", id: "people" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Community", href: "/#membership", id: "community" },
  { label: "Activity", href: "/#coding", id: "coding" },
  { label: "Blog", href: "/blogs", id: "blogs" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [arrowRotation, setArrowRotation] = useState(0);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/blogs")) {
      setActiveId("blogs");
      return;
    }

    const sectionIds = [
      "home",
      "people",
      "skills",
      "work",
      "experience",
      "education",
      "membership",
      "certifications",
      "coding",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const targetId = entry.target.id;
            setActiveId(
              targetId === "home"
                ? ""
                : targetId === "membership" || targetId === "certifications"
                  ? "community"
                  : targetId
            );
          }
        }
      },
      { rootMargin: "-40% 0px -48% 0px", threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScrollBottom = () => {
      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveId("contact");
      }
    };

    window.addEventListener("scroll", onScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollBottom);
    };
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setArrowRotation(Math.min(90, y * 0.25));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#111111]/85 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-4 md:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          onClick={scrollToTop}
          className="font-display text-xl md:text-2xl tracking-tight text-white hover:text-[#38cdfa] transition-colors whitespace-nowrap"
        >
          {config.author}
        </Link>

        {/* Center nav + rotating circular arrow */}
        <div className="hidden xl:flex items-center gap-3">
          <nav aria-label="Primary" className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white text-[#111111] font-semibold"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#111111]/80 hover:scale-105 transition-transform"
            style={{ transform: `rotate(${arrowRotation}deg)` }}
          >
            <svg viewBox="0 0 62 62" className="w-8 h-8">
              <g fill="white" fillRule="nonzero">
                <path d="M31 .5C14.155.5.5 14.155.5 31S14.155 61.5 31 61.5 61.5 47.845 61.5 31 47.845.5 31 .5zm0 1c16.292 0 29.5 13.208 29.5 29.5S47.292 60.5 31 60.5 1.5 47.292 1.5 31 14.708 1.5 31 1.5z" />
                <path d="M38.974 33.704c-1.733-.021-5.35-1.67-15.577-1.712 3.83.877 7.425 2.418 7.318 4.622-.043 1.113-.728 1.926-1.947 1.947-.471 0-.963-.15-1.37-.556-1.37-1.37-1.284-4.922-6.098-6.398l-.407-.107c5.221-1.37 5.2-4.986 6.505-6.462.385-.428.942-.556 1.412-.556 1.156 0 1.883.813 1.905 1.947.021 2.204-3.66 3.787-7.51 4.643 10.377-.064 14.036-1.712 15.748-1.669 1.326 0 2.375.963 2.353 2.14 0 1.24-1.005 2.16-2.332 2.16z" />
              </g>
            </svg>
          </button>
        </div>

        {/* Right: Profile Icons + Resume CTA + Mobile Menu */}
        <div className="flex items-center gap-3">
          <ProfileLinks compact className="hidden sm:flex" />

          <a
            href={config.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-pill px-4 py-2 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-semibold text-[#111111] tracking-tight whitespace-nowrap"
          >
            <span className="hidden sm:inline">get my resume</span>
            <span className="sm:hidden">resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="xl:hidden p-2 rounded-full border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="xl:hidden bg-[#161618]/95 backdrop-blur-lg border-b border-white/10 px-6 py-5 mt-2">
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2 px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-white text-[#111111] font-semibold"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 pt-4 border-t border-white/10">
            <ProfileLinks />
          </div>
        </div>
      )}
    </header>
  );
}
