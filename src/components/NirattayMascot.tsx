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
  "hero",
  "people",
  "skills",
  "work",
  "experience",
  "education",
  "contact",
];

function buildCloudPath(width: number, height: number, bump = 14) {
  const inset = 1.5;
  const centerX = width / 2;
  const centerY = height / 2;
  const radiusX = Math.max(1, centerX - bump - inset);
  const radiusY = Math.max(1, centerY - bump - inset);
  const points = 128;

  return (
    Array.from({ length: points }, (_, index) => {
      const angle = (index / points) * Math.PI * 2;
      const scallop = bump * Math.cos(angle * 8);
      const x = centerX + (radiusX + scallop) * Math.cos(angle);
      const y = centerY + (radiusY + scallop) * Math.sin(angle);
      return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(" ") + " Z"
  );
}

export default function NirattayMascot() {
  const actorRef = useRef<HTMLDivElement>(null);
  const thoughtBubbleRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<MascotPose>("idle");
  const [thought, setThought] = useState("");
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [bubbleSize, setBubbleSize] = useState({ width: 180, height: 80 });
  const [bubbleSide, setBubbleSide] = useState<"left" | "right">("left");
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
      const sections = SECTION_IDS.map((id) => ({
        id,
        element: document.getElementById(id === "hero" ? "home" : id),
      })).filter(
        (section): section is { id: ThoughtSection; element: HTMLElement } =>
          section.element instanceof HTMLElement
      );
      const active = sections.find(({ element }) => {
        const bounds = element.getBoundingClientRect();
        return bounds.top <= middle && bounds.bottom >= middle;
      });
      if (active) return active.id;

      const nearest = sections.reduce<
        { id: ThoughtSection; distance: number } | null
      >((result, section) => {
        const bounds = section.element.getBoundingClientRect();
        const distance =
          middle < bounds.top
            ? bounds.top - middle
            : middle - bounds.bottom;
        return !result || distance < result.distance
          ? { id: section.id, distance }
          : result;
      }, null);
      return nearest?.id ?? "hero";
    };

    const showThought = (next: string) => {
      const delay = thoughtRef.current ? 100 : 0;
      setBubbleVisible(false);
      clearTimer(swapTimer);
      swapTimer = window.setTimeout(() => {
        thoughtRef.current = next;
        setThought(next);
        window.requestAnimationFrame(() => setBubbleVisible(true));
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
      clearThoughtCycle();
      showThought(next);
    };

    const startThoughts = () => {
      if (poseRef.current !== "sit") return;
      const showNext = () => {
        if (poseRef.current !== "sit" || thoughtsShown >= 3) return;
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
      setBubbleSide(bounds.left < 280 ? "right" : "left");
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
    const initialSection = activeSection();
    lastSpokenSection = initialSection === "hero" ? "hero" : null;
    if (initialSection !== "hero") speakForSection();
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

  useEffect(() => {
    const bubble = thoughtBubbleRef.current;
    const actor = actorRef.current;
    if (!bubble || !actor) return;

    const observer = new ResizeObserver(() => {
      const bounds = bubble.getBoundingClientRect();
      if (bounds.width > 0 && bounds.height > 0) {
        setBubbleSize({
          width: Math.ceil(bounds.width),
          height: Math.ceil(bounds.height),
        });
      }
    });
    const updateSide = () => {
      const bounds = actor.getBoundingClientRect();
      setBubbleSide(bounds.left < 280 ? "right" : "left");
    };

    observer.observe(bubble);
    updateSide();
    window.addEventListener("resize", updateSide, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSide);
    };
  }, []);

  const cloudPath = buildCloudPath(bubbleSize.width, bubbleSize.height);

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
        <div
          ref={thoughtBubbleRef}
          className="nirattay-mascot__thought"
          data-visible={bubbleVisible}
          data-side={bubbleSide}
        >
          <svg
            className="nirattay-mascot__cloud"
            width={bubbleSize.width}
            height={bubbleSize.height}
            viewBox={`0 0 ${bubbleSize.width} ${bubbleSize.height}`}
            role="presentation"
          >
            <defs>
              <clipPath
                id="nirattay-thought-cloud-clip"
                clipPathUnits="userSpaceOnUse"
              >
                <path d={cloudPath} />
              </clipPath>
            </defs>
            <path
              d={cloudPath}
              fill="none"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
            <circle
              cx={bubbleSide === "left" ? bubbleSize.width + 5 : -5}
              cy={bubbleSize.height / 2 + 5}
              r="4.5"
              fill="var(--mascot-cloud-bg)"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
            <circle
              cx={bubbleSide === "left" ? bubbleSize.width + 14 : -14}
              cy={bubbleSize.height / 2 + 12}
              r="2.5"
              fill="var(--mascot-cloud-bg)"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
          </svg>
          <div className="nirattay-mascot__thought-glass" />
          <p className="nirattay-mascot__thought-text">{thought}</p>
        </div>
      </div>
    </div>
  );
}
