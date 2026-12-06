"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type MascotPhase = "HOME" | "RUN" | "FLOAT" | "CHAIR" | "SIT" | "THINK";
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
    runA: "/mascot/run-right-a.png",
    runB: "/mascot/run-right-b.png",
    float: "/mascot/float-front.png",
    sit: "/mascot/sit-front.png",
    chair: "/mascot/chair-only.png",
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
    runSpeed: 380,
    frameDuration: 140,
    arrivalDistance: 8,
    floatDuration: 1600,
    chairDuration: 450,
    standDuration: 300,
    thoughtDelay: 600,
    thoughtInterval: 5000,
    touchIdleDelay: 1800,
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

function MascotSprite({
  src,
  visible,
  className = "",
  onLoad,
}: {
  src: string;
  visible: boolean;
  className?: string;
  onLoad: () => void;
}) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      fill
      sizes="(max-width: 640px) 88px, 120px"
      priority
      unoptimized
      draggable={false}
      className={`nirattay-mascot__sprite ${className}`}
      style={{ opacity: visible ? 1 : 0 }}
      onLoad={onLoad}
      onError={(event) => {
        event.currentTarget.style.visibility = "hidden";
      }}
    />
  );
}

export default function NirattayMascot() {
  const actorRef = useRef<HTMLDivElement>(null);
  const phaseRef = useRef<MascotPhase>("HOME");
  const bubbleVisibleRef = useRef(false);
  const touchModeRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const thoughtTextRef = useRef("");
  const loadedSpritesRef = useRef(new Set<string>());
  const [phase, setPhase] = useState<MascotPhase>("HOME");
  const [runFrame, setRunFrame] = useState(0);
  const [sitting, setSitting] = useState(false);
  const [chairVisible, setChairVisible] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [thoughtText, setThoughtText] = useState("");
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const markSpriteLoaded = (src: string) => {
    loadedSpritesRef.current.add(src);
    if (loadedSpritesRef.current.size === 6) setReady(true);
  };

  useEffect(() => {
    const actor = actorRef.current;
    if (!actor) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let direction = 1;
    let lastFrameTime = 0;
    let lastRunFrame = -1;
    let animationFrame: number | null = null;
    let phaseTimer: number | null = null;
    let thoughtTimer: number | null = null;
    let swapTimer: number | null = null;
    let touchTimer: number | null = null;
    let standTimer: number | null = null;
    let chairIsVisible = false;
    let isSitting = false;
    let introductionIndex = 0;
    let lastThought = "";

    const clearTimer = (timer: number | null) => {
      if (timer !== null) window.clearTimeout(timer);
    };

    const clearPhaseTimer = () => {
      clearTimer(phaseTimer);
      phaseTimer = null;
    };

    const clearThoughtTimers = () => {
      clearTimer(thoughtTimer);
      clearTimer(swapTimer);
      thoughtTimer = null;
      swapTimer = null;
    };

    const clearTouchTimer = () => {
      clearTimer(touchTimer);
      touchTimer = null;
    };

    const setCurrentPhase = (next: MascotPhase) => {
      if (phaseRef.current === next) return;
      phaseRef.current = next;
      setPhase(next);
    };

    const setBubble = (visible: boolean) => {
      if (bubbleVisibleRef.current === visible) return;
      bubbleVisibleRef.current = visible;
      setBubbleVisible(visible);
    };

    const setChair = (visible: boolean) => {
      chairIsVisible = visible;
      setChairVisible(visible);
    };

    const setSeated = (seated: boolean) => {
      isSitting = seated;
      setSitting(seated);
    };

    const stopAnimation = () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      lastFrameTime = 0;
    };

    const writePosition = (
      bob = 0,
      lean = 0,
      flip = direction < 0
    ) => {
      actor.style.transform = `translate3d(${x}px, ${y + bob}px, 0) scaleX(${
        flip ? -1 : 1
      }) rotate(${lean}deg)`;
    };

    const placeAtHome = () => {
      const width = actor.offsetWidth || 120;
      const height = actor.offsetHeight || 150;
      x = Math.max(4, window.innerWidth - width - 18);
      y = Math.max(4, window.innerHeight - height);
      direction = 1;
      writePosition();
    };

    const currentSection = (): ThoughtSection => {
      const element = document.elementFromPoint(
        window.innerWidth / 2,
        window.innerHeight / 2
      );
      const section = element?.closest<HTMLElement>(
        SECTION_IDS.map((id) => `#${id}`).join(",")
      );
      const id = section?.id as ThoughtSection | undefined;
      return id && SECTION_IDS.includes(id) ? id : "hero";
    };

    const nextThought = (): string | null => {
      const introduction = NIRATTAY_MASCOT_CONFIG.thoughts.introduction;
      let candidate: string;

      if (introductionIndex < introduction.length) {
        candidate = introduction[introductionIndex];
        introductionIndex += 1;
      } else {
        const options =
          NIRATTAY_MASCOT_CONFIG.thoughts.sections[currentSection()];
        const available =
          options.filter((thought) => thought !== lastThought);
        if (available.length === 0) return null;
        candidate = available[Math.floor(Math.random() * available.length)];
      }

      lastThought = candidate;
      return candidate;
    };

    const startThoughtCycle = () => {
      if (
        phaseRef.current !== "SIT" &&
        phaseRef.current !== "THINK"
      ) {
        return;
      }

      setCurrentPhase("THINK");
      let thoughtsShown = 0;

      const showNext = () => {
        if (thoughtsShown >= 3 || phaseRef.current !== "THINK") return;
        const next = nextThought();
        if (!next) return;
        thoughtsShown += 1;
        const delay = thoughtTextRef.current ? 180 : 0;
        setBubble(false);
        clearTimer(swapTimer);
        swapTimer = window.setTimeout(() => {
          thoughtTextRef.current = next;
          setThoughtText(next);
          window.requestAnimationFrame(() => setBubble(true));
        }, delay);

        if (thoughtsShown < 3) {
          thoughtTimer = window.setTimeout(
            showNext,
            NIRATTAY_MASCOT_CONFIG.timing.thoughtInterval
          );
        }
      };

      showNext();
    };

    const sitAndThink = () => {
      setCurrentPhase("SIT");
      setSeated(true);
      setChair(false);
      clearPhaseTimer();
      phaseTimer = window.setTimeout(
        startThoughtCycle,
        NIRATTAY_MASCOT_CONFIG.timing.thoughtDelay
      );
    };

    const startChair = () => {
      setCurrentPhase("CHAIR");
      setChair(true);
      clearPhaseTimer();
      phaseTimer = window.setTimeout(
        sitAndThink,
        NIRATTAY_MASCOT_CONFIG.timing.chairDuration
      );
    };

    const startFloat = () => {
      if (reducedMotionRef.current) {
        setChair(true);
        sitAndThink();
        return;
      }
      setCurrentPhase("FLOAT");
      clearPhaseTimer();
      phaseTimer = window.setTimeout(
        startChair,
        NIRATTAY_MASCOT_CONFIG.timing.floatDuration
      );
    };

    const chooseTarget = (pointerX: number, pointerY: number) => {
      const width = actor.offsetWidth || 120;
      const height = actor.offsetHeight || 150;
      const targetOnRight = pointerX < width + 90;
      targetX = targetOnRight
        ? pointerX + 70 - width / 2
        : pointerX - 70 - width / 2;
      targetY = pointerY + 40 - height;
      targetX = Math.max(4, Math.min(window.innerWidth - width - 4, targetX));
      targetY = Math.max(4, Math.min(window.innerHeight - height - 4, targetY));
    };

    const animateRun = (time: number) => {
      animationFrame = null;
      if (
        document.hidden ||
        phaseRef.current !== "RUN" ||
        reducedMotionRef.current
      ) {
        return;
      }

      const delta = lastFrameTime
        ? Math.min((time - lastFrameTime) / 1000, 0.05)
        : 0;
      lastFrameTime = time;

      const dx = targetX - x;
      const dy = targetY - y;
      const distance = Math.hypot(dx, dy);
      if (distance <= NIRATTAY_MASCOT_CONFIG.timing.arrivalDistance) {
        x = targetX;
        y = targetY;
        writePosition();
        startFloat();
        return;
      }

      direction = dx < 0 ? -1 : 1;
      const easedSpeed = Math.max(
        105,
        NIRATTAY_MASCOT_CONFIG.timing.runSpeed *
          Math.min(1, distance / 150)
      );
      const step = Math.min(distance, easedSpeed * delta);
      x += (dx / distance) * step;
      y += (dy / distance) * step;
      const bob = Math.sin(time / 95) * 3.5;
      writePosition(bob, direction * 4, direction < 0);

      const frame =
        Math.floor(time / NIRATTAY_MASCOT_CONFIG.timing.frameDuration) % 2;
      if (frame !== lastRunFrame) {
        lastRunFrame = frame;
        setRunFrame(frame);
      }

      animationFrame = window.requestAnimationFrame(animateRun);
    };

    const startRunLoop = () => {
      if (animationFrame !== null || document.hidden) return;
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(animateRun);
    };

    const resetToStanding = (scheduleTouchRest: boolean) => {
      stopAnimation();
      clearPhaseTimer();
      clearThoughtTimers();
      clearTouchTimer();
      clearTimer(standTimer);
      standTimer = null;
      setBubble(false);

      if (reducedMotionRef.current) {
        placeAtHome();
        setChair(true);
        setSeated(true);
        setCurrentPhase("SIT");
        phaseTimer = window.setTimeout(
          startThoughtCycle,
          NIRATTAY_MASCOT_CONFIG.timing.thoughtDelay
        );
        return;
      }

      setChair(false);
      setSeated(false);
      setCurrentPhase("HOME");
      placeAtHome();
      if (scheduleTouchRest && touchModeRef.current) {
        touchTimer = window.setTimeout(
          startFloat,
          NIRATTAY_MASCOT_CONFIG.timing.touchIdleDelay
        );
      }
    };

    const isInteractiveTarget = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(
        target.closest(
          '[data-project-card],a,button,[role="button"],input,textarea,select,[tabindex]:not([tabindex="-1"])'
        )
      );

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || touchModeRef.current) return;

      if (isInteractiveTarget(event.target)) {
        setBubble(false);
        clearThoughtTimers();
        clearPhaseTimer();
        if (phaseRef.current === "RUN" || phaseRef.current === "FLOAT") {
          stopAnimation();
          setSeated(false);
          setCurrentPhase("HOME");
          setRunFrame(0);
        }
        return;
      }

      clearTouchTimer();
      clearThoughtTimers();
      clearPhaseTimer();
      setBubble(false);
      chooseTarget(event.clientX, event.clientY);

      if (reducedMotionRef.current) {
        stopAnimation();
        placeAtHome();
        setChair(true);
        setSeated(true);
        setCurrentPhase("SIT");
        phaseTimer = window.setTimeout(
          startThoughtCycle,
          NIRATTAY_MASCOT_CONFIG.timing.thoughtDelay
        );
        return;
      }

      const wasSeated = chairIsVisible || isSitting;
      if (phaseRef.current !== "RUN") {
        setCurrentPhase("RUN");
        setRunFrame(0);
        lastRunFrame = -1;
      }

      if (wasSeated) {
        setChair(true);
        setSeated(false);
        if (standTimer === null) {
          standTimer = window.setTimeout(() => {
            standTimer = null;
            setChair(false);
            startRunLoop();
          }, NIRATTAY_MASCOT_CONFIG.timing.standDuration);
        }
      } else if (standTimer === null) {
        startRunLoop();
      }
    };

    const scheduleTouchRest = () => {
      clearTouchTimer();
      if (!touchModeRef.current || reducedMotionRef.current) return;
      touchTimer = window.setTimeout(
        startFloat,
        NIRATTAY_MASCOT_CONFIG.timing.touchIdleDelay
      );
    };

    const handleTouchReset = () => {
      if (!touchModeRef.current) return;
      resetToStanding(true);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopAnimation();
      } else if (phaseRef.current === "RUN") {
        startRunLoop();
      }
    };

    const handleResize = () => {
      if (phaseRef.current === "HOME" || touchModeRef.current) {
        placeAtHome();
      } else {
        const width = actor.offsetWidth || 120;
        const height = actor.offsetHeight || 150;
        x = Math.min(x, window.innerWidth - width - 4);
        y = Math.min(y, window.innerHeight - height - 4);
        targetX = Math.min(targetX, window.innerWidth - width - 4);
        targetY = Math.min(targetY, window.innerHeight - height - 4);
        writePosition();
      }
    };

    const handleMotionChange = () => {
      reducedMotionRef.current = motionQuery.matches;
      setReducedMotion(motionQuery.matches);
      if (motionQuery.matches) {
        resetToStanding(false);
      } else if (phaseRef.current === "SIT" || phaseRef.current === "THINK") {
        resetToStanding(touchModeRef.current);
      }
    };

    const handleTouchModeChange = () => {
      touchModeRef.current = touchQuery.matches;
      if (touchModeRef.current) {
        resetToStanding(true);
      } else {
        clearTouchTimer();
        resetToStanding(false);
      }
    };

    reducedMotionRef.current = motionQuery.matches;
    touchModeRef.current = touchQuery.matches;
    setReducedMotion(motionQuery.matches);
    placeAtHome();

    if (motionQuery.matches) {
      setChair(true);
      setSeated(true);
      setCurrentPhase("SIT");
      phaseTimer = window.setTimeout(
        startThoughtCycle,
        NIRATTAY_MASCOT_CONFIG.timing.thoughtDelay
      );
    } else {
      scheduleTouchRest();
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handleTouchReset, {
      passive: true,
    });
    window.addEventListener("scroll", handleTouchReset, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);
    touchQuery.addEventListener("change", handleTouchModeChange);

    return () => {
      stopAnimation();
      clearPhaseTimer();
      clearThoughtTimers();
      clearTouchTimer();
      clearTimer(standTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handleTouchReset);
      window.removeEventListener("scroll", handleTouchReset);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
      touchQuery.removeEventListener("change", handleTouchModeChange);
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
        data-phase={phase}
      >
        <div
          className="nirattay-mascot__character"
          data-breathing={phase === "HOME"}
          data-floating={phase === "FLOAT"}
          data-settling={phase === "SIT"}
        >
          <MascotSprite
            src={NIRATTAY_MASCOT_CONFIG.sprites.idle}
            visible={phase === "HOME" || phase === "CHAIR"}
            onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.idle)}
          />
          <MascotSprite
            src={NIRATTAY_MASCOT_CONFIG.sprites.runA}
            visible={phase === "RUN" && runFrame === 0}
            onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.runA)}
          />
          <MascotSprite
            src={NIRATTAY_MASCOT_CONFIG.sprites.runB}
            visible={phase === "RUN" && runFrame === 1}
            onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.runB)}
          />
          <MascotSprite
            src={NIRATTAY_MASCOT_CONFIG.sprites.float}
            visible={phase === "FLOAT"}
            onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.float)}
          />
          <MascotSprite
            src={NIRATTAY_MASCOT_CONFIG.sprites.sit}
            visible={sitting}
            className="nirattay-mascot__sitting-sprite"
            onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.sit)}
          />
          <div className="nirattay-mascot__ground-shadow" />
        </div>

        <Image
          src={NIRATTAY_MASCOT_CONFIG.sprites.chair}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 132px, 180px"
          priority
          unoptimized
          draggable={false}
          className="nirattay-mascot__sprite nirattay-mascot__chair"
          data-visible={chairVisible}
          onLoad={() => markSpriteLoaded(NIRATTAY_MASCOT_CONFIG.sprites.chair)}
          onError={(event) => {
            event.currentTarget.style.visibility = "hidden";
          }}
        />

        <div
          className="nirattay-mascot__thought"
          data-visible={bubbleVisible}
          aria-hidden="true"
        >
          <svg
            className="nirattay-mascot__cloud"
            viewBox="0 0 280 178"
            role="presentation"
          >
            <path
              d="M75 26C61 7 34 11 31 34 8 34 1 61 19 75 4 95 17 119 42 118 42 142 69 151 88 136 104 157 133 155 145 135 166 152 195 144 202 121 229 129 250 111 241 88 263 76 260 48 238 41 240 17 211 7 192 22 175 2 146 5 138 26 122 8 92 8 75 26Z"
              fill="var(--mascot-cloud-bg)"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
            <circle
              cx="214"
              cy="151"
              r="5"
              fill="var(--mascot-cloud-bg)"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
            <circle
              cx="228"
              cy="166"
              r="2.5"
              fill="var(--mascot-cloud-bg)"
              stroke="var(--mascot-cloud-border)"
              strokeWidth="1.5"
            />
          </svg>
          <p className="nirattay-mascot__thought-text">{thoughtText}</p>
        </div>
      </div>
    </div>
  );
}
