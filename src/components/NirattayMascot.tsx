"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type MascotMode = "idle" | "running" | "book" | "laptop";
type MascotCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";
type ThoughtSection =
  | "work"
  | "skills"
  | "people"
  | "experience"
  | "education"
  | "contact"
  | "hero";
type PageSectionId =
  | "home"
  | "people"
  | "skills"
  | "work"
  | "experience"
  | "education"
  | "coding"
  | "contact";
type ActivePageSection = {
  id: PageSectionId;
  thought: ThoughtSection;
  element: HTMLElement;
};

const MASCOT_POSITION_STORAGE_KEY = "nirattay-mascot-corner";

function isMascotCorner(value: string | null): value is MascotCorner {
  return (
    value === "top-left" ||
    value === "top-right" ||
    value === "bottom-left" ||
    value === "bottom-right"
  );
}

export const NIRATTAY_MASCOT_CONFIG = {
  media: {
    idle: "/mascot/idle-front.png",
    running: "/mascot/nirattay-run.webp",
    book: "/mascot/nirattay-book.webp",
    laptop: "/mascot/nirattay-laptop.webp",
    poster: "/mascot/nirattay-poster.png",
  },
  thoughts: {
    introduction: [
      "Hi, I'm Nirattay.",
      "I build AI that sees, reads and reasons.",
      "Scroll on. The projects are the fun part.",
    ],
    sections: {
      work: [
        "MedClassify: 2+ minutes down to under 500ms.",
        "DRISHTI turns detections into GPS coordinates.",
        "EXPLAIN_ML shows why a model decided.",
      ],
      skills: [
        "PyTorch, FastAPI, Next.js. Python first.",
        "Computer vision is my favourite part.",
      ],
      people: ["English, Bengali, Hindi and German."],
      experience: ["Seven roles so far. Four still active."],
      education: ["SRMIST, class of 2029."],
      contact: ["Say hello. The copy button saves a step."],
      hero: ["I build AI that sees, reads and reasons."],
    } satisfies Record<ThoughtSection, string[]>,
  },
  timing: {
    pointerIdle: 850,
    scrollSettle: 700,
    thoughtDelay: 300,
    thoughtInterval: 5000,
    readingModeInterval: 5000,
    touchIdle: 1800,
  },
} as const;

const PAGE_SECTIONS: ReadonlyArray<{
  id: PageSectionId;
  thought: ThoughtSection;
}> = [
  { id: "home", thought: "hero" },
  { id: "people", thought: "people" },
  { id: "skills", thought: "skills" },
  { id: "work", thought: "work" },
  { id: "experience", thought: "experience" },
  { id: "education", thought: "education" },
  { id: "coding", thought: "experience" },
  { id: "contact", thought: "contact" },
];

export default function NirattayMascot() {
  const actorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<MascotMode>("idle");
  const [thought, setThought] = useState("");
  const [thoughtVisible, setThoughtVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [thoughtSide, setThoughtSide] = useState<"left" | "right">("left");
  const modeRef = useRef<MascotMode>("idle");
  const thoughtRef = useRef("");
  const draggingRef = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    let idleTimer: number | null = null;
    let readingTimer: number | null = null;
    let thoughtTimer: number | null = null;
    let swapTimer: number | null = null;
    let thoughtIndex = 0;
    let lastThought = "";
    let lastSpokenSection: ThoughtSection | null = null;
    let lastPositionedSection: PageSectionId | null = null;
    let thoughtsShown = 0;
    let sectionFrame: number | null = null;
    let readingMode: "book" | "laptop" = "book";

    const changeMode = (next: MascotMode) => {
      if (modeRef.current === next) return;
      modeRef.current = next;
      setMode(next);
    };

    const clearTimer = (timer: number | null) => {
      if (timer !== null) window.clearTimeout(timer);
    };

    const clearThoughtCycle = () => {
      clearTimer(thoughtTimer);
      clearTimer(swapTimer);
      thoughtTimer = null;
      swapTimer = null;
      thoughtsShown = 0;
    };

    const activeSection = (): ActivePageSection | null => {
      const middle = window.innerHeight / 2;
      const sections: ActivePageSection[] = PAGE_SECTIONS.map((section) => ({
        ...section,
        element: document.getElementById(section.id),
      })).filter(
        (section): section is ActivePageSection =>
          section.element instanceof HTMLElement
      );
      const active = sections.find(({ element }) => {
        const bounds = element.getBoundingClientRect();
        return bounds.top <= middle && bounds.bottom >= middle;
      });
      if (active) return active;

      return sections.reduce<{
        section: ActivePageSection;
        distance: number;
      } | null>((result, section) => {
        const bounds = section.element.getBoundingClientRect();
        const distance =
          middle < bounds.top
            ? bounds.top - middle
            : middle - bounds.bottom;
        return !result || distance < result.distance
          ? { section, distance }
          : result;
      }, null)?.section ?? null;
    };

    const isReading = () =>
      modeRef.current === "book" || modeRef.current === "laptop";

    const positionAtSectionBottom = (
      section: ActivePageSection | null,
      animate: boolean
    ) => {
      const actor = actorRef.current;
      if (!actor) return;

      const actorHeight = actor.offsetHeight;
      const maxTop = Math.max(14, window.innerHeight - actorHeight - 14);
      const headerBottom =
        document.querySelector<HTMLElement>("header")?.getBoundingClientRect()
          .bottom ?? 0;
      const minTop = Math.min(maxTop, Math.max(14, headerBottom + 10));
      const sectionBottom =
        section?.element.getBoundingClientRect().bottom ?? window.innerHeight;
      const top = Math.max(
        minTop,
        Math.min(sectionBottom - actorHeight - 14, maxTop)
      );
      const onLeft = actor.dataset.corner?.endsWith("left") ?? false;
      const left = onLeft ? 14 : window.innerWidth - actor.offsetWidth - 14;

      if (animate && !motionQuery.matches) {
        actor.style.transition =
          "top 520ms cubic-bezier(0.22, 1, 0.36, 1), left 520ms cubic-bezier(0.22, 1, 0.36, 1)";
      } else if (modeRef.current !== "running" || motionQuery.matches) {
        actor.style.transition = "none";
      }
      actor.style.right = "auto";
      actor.style.bottom = "auto";
      actor.style.left = `${Math.max(14, left)}px`;
      actor.style.top = `${top}px`;
      setThoughtSide(onLeft ? "right" : "left");
    };

    const showThought = (next: string) => {
      const delay = thoughtRef.current ? 100 : 0;
      setThoughtVisible(false);
      clearTimer(swapTimer);
      swapTimer = window.setTimeout(() => {
        thoughtRef.current = next;
        setThought(next);
        window.requestAnimationFrame(() => setThoughtVisible(true));
      }, delay);
    };

    const getNextThought = (): string | null => {
      const introduction = NIRATTAY_MASCOT_CONFIG.thoughts.introduction;
      if (thoughtIndex < introduction.length) {
        lastThought = introduction[thoughtIndex];
        thoughtIndex += 1;
        return lastThought;
      }

      const options =
        NIRATTAY_MASCOT_CONFIG.thoughts.sections[
          activeSection()?.thought ?? "hero"
        ];
      const available = options.filter((line) => line !== lastThought);
      if (!available.length) return null;
      lastThought = available[Math.floor(Math.random() * available.length)];
      return lastThought;
    };

    const speakForSection = (section: ThoughtSection) => {
      if (section === lastSpokenSection) return;
      lastSpokenSection = section;
      const options = NIRATTAY_MASCOT_CONFIG.thoughts.sections[section];
      const available = options.filter((line) => line !== lastThought);
      const next =
        available[Math.floor(Math.random() * available.length)] ?? options[0];
      thoughtIndex = NIRATTAY_MASCOT_CONFIG.thoughts.introduction.length;
      lastThought = next;
      clearThoughtCycle();
      showThought(next);
    };

    const startThoughts = () => {
      if (!isReading()) return;
      const showNext = () => {
        if (!isReading() || thoughtsShown >= 3) return;
        const next = getNextThought();
        if (!next) return;
        thoughtsShown += 1;
        showThought(next);
        if (thoughtsShown < 3) {
          thoughtTimer = window.setTimeout(
            showNext,
            NIRATTAY_MASCOT_CONFIG.timing.thoughtInterval
          );
        }
      };
      showNext();
    };

    const switchReadingMode = () => {
      readingMode = readingMode === "book" ? "laptop" : "book";
      changeMode(readingMode);
      readingTimer = window.setTimeout(
        switchReadingMode,
        NIRATTAY_MASCOT_CONFIG.timing.readingModeInterval
      );
    };

    const startReading = () => {
      readingMode = readingMode === "book" ? "laptop" : "book";
      changeMode(readingMode);
      clearTimer(readingTimer);
      readingTimer = window.setTimeout(
        switchReadingMode,
        NIRATTAY_MASCOT_CONFIG.timing.readingModeInterval
      );
      clearTimer(thoughtTimer);
      thoughtTimer = window.setTimeout(
        startThoughts,
        NIRATTAY_MASCOT_CONFIG.timing.thoughtDelay
      );
    };

    const clearRestTimers = () => {
      clearTimer(idleTimer);
      clearTimer(readingTimer);
      idleTimer = null;
      readingTimer = null;
    };

    const resetToIdle = () => {
      clearRestTimers();
      clearThoughtCycle();
      changeMode("idle");
    };

    const scheduleReading = (delay: number) => {
      clearRestTimers();
      idleTimer = window.setTimeout(startReading, delay);
    };

    const handleActivity = () => {
      if (draggingRef.current) return;
      resetToIdle();
      scheduleReading(
        touchQuery.matches
          ? NIRATTAY_MASCOT_CONFIG.timing.touchIdle
          : NIRATTAY_MASCOT_CONFIG.timing.pointerIdle
      );
    };

    const handleMotionChange = () => {
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        clearRestTimers();
        clearThoughtCycle();
        startReading();
      } else {
        handleActivity();
      }
    };

    const handleTouchChange = () => {
      handleActivity();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        clearRestTimers();
        clearThoughtCycle();
      } else {
        handleActivity();
      }
    };

    const handleScroll = () => {
      if (sectionFrame !== null) return;
      sectionFrame = window.requestAnimationFrame(() => {
        sectionFrame = null;
        const section = activeSection();
        clearRestTimers();
        clearThoughtCycle();
        positionAtSectionBottom(
          section,
          section !== null && section.id !== lastPositionedSection
        );
        if (section?.id !== lastPositionedSection) {
          lastPositionedSection = section?.id ?? null;
          if (section) speakForSection(section.thought);
        }

        if (motionQuery.matches) {
          changeMode("idle");
        } else {
          changeMode("running");
        }
        idleTimer = window.setTimeout(
          startReading,
          NIRATTAY_MASCOT_CONFIG.timing.scrollSettle
        );
      });
    };

    const actor = actorRef.current;
    if (!actor) return;
    let dragStartX = 0;
    let dragStartY = 0;
    let actorStartX = 0;
    let actorStartY = 0;
    let activePointerId: number | null = null;

    const handleDragStart = (event: PointerEvent) => {
      if (event.button !== 0) return;
      draggingRef.current = true;
      activePointerId = event.pointerId;
      actor.setPointerCapture(event.pointerId);
      const bounds = actor.getBoundingClientRect();
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      actorStartX = bounds.left;
      actorStartY = bounds.top;
      actor.style.left = `${bounds.left}px`;
      actor.style.top = `${bounds.top}px`;
      actor.style.right = "auto";
      actor.style.bottom = "auto";
      actor.style.transition = "none";
      resetToIdle();
    };

    const handleDragMove = (event: PointerEvent) => {
      if (!draggingRef.current || event.pointerId !== activePointerId) return;
      const maxX = window.innerWidth - actor.offsetWidth;
      const maxY = window.innerHeight - actor.offsetHeight;
      const nextX = Math.max(
        0,
        Math.min(maxX, actorStartX + event.clientX - dragStartX)
      );
      const nextY = Math.max(
        0,
        Math.min(maxY, actorStartY + event.clientY - dragStartY)
      );
      actor.style.left = `${nextX}px`;
      actor.style.top = `${nextY}px`;
    };

    const handleDragEnd = (event: PointerEvent) => {
      if (!draggingRef.current || event.pointerId !== activePointerId) return;
      draggingRef.current = false;
      activePointerId = null;
      if (actor.hasPointerCapture(event.pointerId)) {
        actor.releasePointerCapture(event.pointerId);
      }

      const bounds = actor.getBoundingClientRect();
      const onLeft = bounds.left + bounds.width / 2 < window.innerWidth / 2;
      const onTop = bounds.top + bounds.height / 2 < window.innerHeight / 2;
      setThoughtSide(bounds.left < 280 ? "right" : "left");
      const cornerValue = `${onTop ? "top" : "bottom"}-${
        onLeft ? "left" : "right"
      }`;
      if (isMascotCorner(cornerValue)) {
        actor.dataset.corner = cornerValue;
        try {
          window.localStorage.setItem(
            MASCOT_POSITION_STORAGE_KEY,
            cornerValue
          );
        } catch (error) {
          console.warn("Could not save the mascot position preference.", error);
        }
      }
      actor.style.left = onLeft ? "16px" : "auto";
      actor.style.right = onLeft ? "auto" : "16px";
      actor.style.top = onTop ? "16px" : "auto";
      actor.style.bottom = onTop ? "auto" : "0px";
      actor.style.transition = "left 180ms ease, right 180ms ease, top 180ms ease, bottom 180ms ease";
      scheduleReading(
        touchQuery.matches
          ? NIRATTAY_MASCOT_CONFIG.timing.touchIdle
          : NIRATTAY_MASCOT_CONFIG.timing.pointerIdle
      );
    };

    setReducedMotion(motionQuery.matches);
    try {
      const savedCorner = window.localStorage.getItem(
        MASCOT_POSITION_STORAGE_KEY
      );
      if (isMascotCorner(savedCorner)) {
        actor.dataset.corner = savedCorner;
      }
    } catch (error) {
      console.warn("Could not load the mascot position preference.", error);
    }
    const initialSection = activeSection();
    lastPositionedSection = initialSection?.id ?? null;
    lastSpokenSection =
      initialSection?.thought === "hero" ? "hero" : null;
    positionAtSectionBottom(initialSection, false);
    if (initialSection && initialSection.thought !== "hero") {
      speakForSection(initialSection.thought);
    }
    scheduleReading(
      touchQuery.matches
        ? NIRATTAY_MASCOT_CONFIG.timing.touchIdle
        : NIRATTAY_MASCOT_CONFIG.timing.pointerIdle
    );

    const handleResize = () => {
      positionAtSectionBottom(activeSection(), false);
    };

    window.addEventListener("pointermove", handleActivity, { passive: true });
    window.addEventListener("pointerdown", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);
    touchQuery.addEventListener("change", handleTouchChange);
    actor.addEventListener("pointerdown", handleDragStart);
    actor.addEventListener("pointermove", handleDragMove);
    actor.addEventListener("pointerup", handleDragEnd);
    actor.addEventListener("pointercancel", handleDragEnd);

    return () => {
      clearRestTimers();
      clearThoughtCycle();
      if (sectionFrame !== null) {
        window.cancelAnimationFrame(sectionFrame);
      }
      window.removeEventListener("pointermove", handleActivity);
      window.removeEventListener("pointerdown", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
      touchQuery.removeEventListener("change", handleTouchChange);
      actor.removeEventListener("pointerdown", handleDragStart);
      actor.removeEventListener("pointermove", handleDragMove);
      actor.removeEventListener("pointerup", handleDragEnd);
      actor.removeEventListener("pointercancel", handleDragEnd);
    };
  }, []);

  return (
    <div
      className="nirattay-mascot fixed inset-0 z-[35] pointer-events-none"
      aria-hidden="true"
      data-ready={ready}
      data-reduced-motion={reducedMotion}
    >
      <div
        ref={actorRef}
        className="nirattay-mascot__actor"
        data-mode={mode}
        data-corner="bottom-left"
        onDragStart={(event) => event.preventDefault()}
      >
        <Image
          src={
            reducedMotion
              ? NIRATTAY_MASCOT_CONFIG.media.poster
              : videoFailed
                ? NIRATTAY_MASCOT_CONFIG.media.idle
                : NIRATTAY_MASCOT_CONFIG.media[mode]
          }
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 120px, 160px"
          priority
          unoptimized
          draggable={false}
          className="nirattay-mascot__sprite"
          onLoad={() => setReady(true)}
          onError={() => {
            if (videoFailed) {
              setReady(true);
            } else {
              setVideoFailed(true);
            }
          }}
        />
        <div
          className="nirattay-mascot__thought"
          data-visible={thoughtVisible}
          data-side={thoughtSide}
        >
          <p className="nirattay-mascot__thought-text">{thought}</p>
        </div>
      </div>
    </div>
  );
}
