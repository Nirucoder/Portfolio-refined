"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type MascotPose = "idle" | "float" | "sit";
type ThoughtSection =
  | "work"
  | "skills"
  | "people"
  | "experience"
  | "education"
  | "contact"
  | "hero";

export const NIRATTAY_MASCOT_CONFIG = {
  sprites: {
    idle: "/mascot/idle-front.png",
    float: "/mascot/float-front.png",
    sit: "/mascot/sit-front.png",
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
    sitAfterIdle: 1500,
    floatDuration: 700,
    thoughtDelay: 600,
    thoughtInterval: 5000,
    touchIdle: 1800,
  },
} as const;

const SECTION_IDS: ThoughtSection[] = [
  "work",
  "skills",
  "people",
  "experience",
  "education",
  "contact",
];

export default function NirattayMascot() {
  const actorRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<MascotPose>("idle");
  const [thought, setThought] = useState("");
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const poseRef = useRef<MascotPose>("idle");
  const thoughtRef = useRef("");
  const loadedSpritesRef = useRef(new Set<string>());
  const draggingRef = useRef(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    let idleTimer: number | null = null;
    let floatTimer: number | null = null;
    let thoughtTimer: number | null = null;
    let swapTimer: number | null = null;
    let thoughtIndex = 0;
    let lastThought = "";
    let lastSpokenSection: ThoughtSection | null = null;
    let thoughtsShown = 0;
    let sectionFrame: number | null = null;

    const changePose = (next: MascotPose) => {
      poseRef.current = next;
      setPose(next);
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

    const activeSection = (): ThoughtSection => {
      const middle = window.innerHeight / 2;
      const section = SECTION_IDS.map((id) => document.getElementById(id)).find(
        (element) => {
          if (!element) return false;
          const bounds = element.getBoundingClientRect();
          return bounds.top <= middle && bounds.bottom >= middle;
        }
      );
      return (section?.id as ThoughtSection | undefined) ?? "hero";
    };

    const getNextThought = (): string | null => {
      const introduction = NIRATTAY_MASCOT_CONFIG.thoughts.introduction;
      if (thoughtIndex < introduction.length) {
        lastThought = introduction[thoughtIndex];
        thoughtIndex += 1;
        return lastThought;
      }

      const options =
        NIRATTAY_MASCOT_CONFIG.thoughts.sections[activeSection()];
      const available = options.filter((line) => line !== lastThought);
      if (!available.length) return null;
      lastThought = available[Math.floor(Math.random() * available.length)];
      return lastThought;
    };

    const speakForSection = () => {
      const section = activeSection();
      if (section === lastSpokenSection) return;
      lastSpokenSection = section;
      const options = NIRATTAY_MASCOT_CONFIG.thoughts.sections[section];
      const available = options.filter((line) => line !== lastThought);
      const next =
        available[Math.floor(Math.random() * available.length)] ?? options[0];
      thoughtIndex = NIRATTAY_MASCOT_CONFIG.thoughts.introduction.length;
      lastThought = next;
      thoughtRef.current = next;
      clearThoughtCycle();
      setThought(next);
      window.requestAnimationFrame(() => setBubbleVisible(true));
    };

    const startThoughts = () => {
      if (poseRef.current !== "sit") return;
      const showNext = () => {
        if (poseRef.current !== "sit" || thoughtsShown >= 3) return;
        const next = getNextThought();
        if (!next) return;
        thoughtsShown += 1;
        setBubbleVisible(false);
        clearTimer(swapTimer);
        swapTimer = window.setTimeout(
          () => {
            thoughtRef.current = next;
            setThought(next);
            window.requestAnimationFrame(() => setBubbleVisible(true));
          },
          thoughtRef.current ? 180 : 0
        );
        if (thoughtsShown < 3) {
          thoughtTimer = window.setTimeout(
            showNext,
            NIRATTAY_MASCOT_CONFIG.timing.thoughtInterval
          );
        }
      };
      showNext();
    };

    const sitAndSpeak = () => {
      changePose("sit");
      clearTimer(thoughtTimer);
      thoughtTimer = window.setTimeout(
        startThoughts,
        NIRATTAY_MASCOT_CONFIG.timing.thoughtDelay
      );
    };

    const clearRestTimers = () => {
      clearTimer(idleTimer);
      clearTimer(floatTimer);
      idleTimer = null;
      floatTimer = null;
    };

    const resetToIdle = () => {
      clearRestTimers();
      clearThoughtCycle();
      setBubbleVisible(false);
      changePose("idle");
    };

    const scheduleRest = (delay: number) => {
      clearRestTimers();
      if (motionQuery.matches) {
        idleTimer = window.setTimeout(sitAndSpeak, delay);
        return;
      }

      const floatDuration = Math.min(
        delay,
        NIRATTAY_MASCOT_CONFIG.timing.floatDuration
      );
      idleTimer = window.setTimeout(() => {
        changePose("float");
        floatTimer = window.setTimeout(
          sitAndSpeak,
          delay - floatDuration
        );
      }, delay - floatDuration);
    };

    const handleActivity = () => {
      if (draggingRef.current) return;
      resetToIdle();
      scheduleRest(
        touchQuery.matches
          ? NIRATTAY_MASCOT_CONFIG.timing.touchIdle
          : NIRATTAY_MASCOT_CONFIG.timing.sitAfterIdle
      );
    };

    const handleMotionChange = () => {
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        clearRestTimers();
        clearThoughtCycle();
        setBubbleVisible(false);
        sitAndSpeak();
      } else {
        resetToIdle();
        scheduleRest(touchQuery.matches ? 1800 : 1500);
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
      handleActivity();
      if (sectionFrame !== null) return;
      sectionFrame = window.requestAnimationFrame(() => {
        sectionFrame = null;
        speakForSection();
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
      actor.dataset.corner = `${onTop ? "top" : "bottom"}-${
        onLeft ? "left" : "right"
      }`;
      actor.style.left = onLeft ? "16px" : "auto";
      actor.style.right = onLeft ? "auto" : "16px";
      actor.style.top = onTop ? "16px" : "auto";
      actor.style.bottom = onTop ? "auto" : "0px";
      actor.style.transition = "left 180ms ease, right 180ms ease, top 180ms ease, bottom 180ms ease";
      scheduleRest(
        touchQuery.matches
          ? NIRATTAY_MASCOT_CONFIG.timing.touchIdle
          : NIRATTAY_MASCOT_CONFIG.timing.sitAfterIdle
      );
    };

    setReducedMotion(motionQuery.matches);
    lastSpokenSection = activeSection();
    if (motionQuery.matches) {
      scheduleRest(NIRATTAY_MASCOT_CONFIG.timing.sitAfterIdle);
    } else {
      scheduleRest(
        touchQuery.matches
          ? NIRATTAY_MASCOT_CONFIG.timing.touchIdle
          : NIRATTAY_MASCOT_CONFIG.timing.sitAfterIdle
      );
    }

    window.addEventListener("pointermove", handleActivity, { passive: true });
    window.addEventListener("pointerdown", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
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
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
      touchQuery.removeEventListener("change", handleTouchChange);
      actor.removeEventListener("pointerdown", handleDragStart);
      actor.removeEventListener("pointermove", handleDragMove);
      actor.removeEventListener("pointerup", handleDragEnd);
      actor.removeEventListener("pointercancel", handleDragEnd);
    };
  }, []);

  const markSpriteLoaded = (src: string) => {
    loadedSpritesRef.current.add(src);
    if (loadedSpritesRef.current.size === 3) setReady(true);
  };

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
        data-pose={pose}
        data-corner="bottom-right"
        onDragStart={(event) => event.preventDefault()}
      >
        <Image
          src={NIRATTAY_MASCOT_CONFIG.sprites.idle}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 88px, 120px"
          priority
          unoptimized
          draggable={false}
          className="nirattay-mascot__sprite nirattay-mascot__idle"
          onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.idle)}
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />
        <Image
          src={NIRATTAY_MASCOT_CONFIG.sprites.float}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 88px, 120px"
          priority
          unoptimized
          draggable={false}
          className="nirattay-mascot__sprite nirattay-mascot__float"
          onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.float)}
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />
        <Image
          src={NIRATTAY_MASCOT_CONFIG.sprites.sit}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 88px, 120px"
          priority
          unoptimized
          draggable={false}
          className="nirattay-mascot__sprite nirattay-mascot__sit"
          onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.sit)}
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />
        <div className="nirattay-mascot__thought" data-visible={bubbleVisible}>
          <svg
            className="nirattay-mascot__cloud"
            viewBox="0 0 280 178"
            role="presentation"
          >
            <path
              d="M75 26C61 7 34 11 31 34 8 34 1 61 19 75 4 95 17 119 42 118 42 142 69 151 88 136 104 157 133 155 145 135 166 152 195 144 202 121 229 129 250 111 241 88 263 76 260 48 238 41 240 17 211 7 192 22 175 2 146 5 138 26 122 8 92 8 75 26Z"
              fill="var(--mascot-cloud-bg)"
              fillOpacity="0.62"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
            <circle
              cx="214"
              cy="151"
              r="5"
              fill="var(--mascot-cloud-bg)"
              fillOpacity="0.62"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
            <circle
              cx="228"
              cy="166"
              r="2.5"
              fill="var(--mascot-cloud-bg)"
              fillOpacity="0.62"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
          </svg>
          <p className="nirattay-mascot__thought-text">{thought}</p>
        </div>
      </div>
    </div>
  );
}
