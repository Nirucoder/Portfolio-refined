"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type {
  FocusEvent,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, BookOpen, Code2, Github } from "lucide-react";
import type { IconType } from "react-icons";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiExpress,
  SiFastapi,
  SiLeaflet,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPytorch,
  SiScikitlearn,
  SiSqlalchemy,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiPython,
} from "react-icons/si";
import projects, {
  type Project,
  type ProjectFilterCategory,
} from "@/data/projects";

const FILTERS: { key: "All" | ProjectFilterCategory; label: string }[] = [
  { key: "All", label: "All" },
  { key: "ML", label: "AI / ML" },
  { key: "Web", label: "Full-Stack" },
  { key: "Data", label: "Data" },
];

const TECH_STACK_ICONS: Record<string, { Icon: IconType; color: string }> = {
  "Next.js": { Icon: RiNextjsFill, color: "#FFFFFF" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  Tailwind: { Icon: SiTailwindcss, color: "#38BDF8" },
  PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
  FastAPI: { Icon: SiFastapi, color: "#009688" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  SQLAlchemy: { Icon: SiSqlalchemy, color: "#D71F00" },
  React: { Icon: RiReactjsFill, color: "#61DAFB" },
  "Node.js": { Icon: RiNodejsFill, color: "#68A063" },
  Express: { Icon: SiExpress, color: "#F1EFE7" },
  Supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  Python: { Icon: SiPython, color: "#FFD43B" },
  Streamlit: { Icon: SiStreamlit, color: "#FF4B4B" },
  "scikit-learn": { Icon: SiScikitlearn, color: "#F7931E" },
  OpenCV: { Icon: SiOpencv, color: "#5C3EE8" },
  Vite: { Icon: SiVite, color: "#A78BFA" },
  Leaflet: { Icon: SiLeaflet, color: "#78B159" },
  Pandas: { Icon: SiPandas, color: "#A6A9FF" },
};

function TechStackPill({ name }: { name: string }) {
  const technology = TECH_STACK_ICONS[name];
  const Icon = technology?.Icon;

  return (
    <span className="inline-flex items-center gap-2 rounded bg-[var(--project-panel-tag)] px-2.5 py-1.5 text-xs font-medium text-[var(--project-panel-text)]">
      {Icon ? (
        <Icon
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          style={{ color: technology.color }}
        />
      ) : (
        <Code2
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[var(--project-panel-description)]"
        />
      )}
      {name}
    </span>
  );
}

type ProjectCardProps = {
  project: Project;
  expanded: boolean;
  reducedMotion: boolean;
  index: number;
  className?: string;
  onPointerEnter: (projectId: string) => void;
  onPointerLeave: (projectId: string) => void;
  onFocus: (projectId: string) => void;
  onBlur: (projectId: string, event: FocusEvent<HTMLElement>) => void;
  onClick: (projectId: string, event: MouseEvent<HTMLElement>) => void;
};

function renderDescription(description: string) {
  return description.split(/(\[\[[^\]]+\]\])/g).map((part, index) => {
    if (part.startsWith("[[") && part.endsWith("]]")) {
      return (
        <span
          key={index}
          className="font-semibold text-[var(--project-metric)]"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

function ProjectCard({
  project,
  expanded,
  reducedMotion,
  index,
  className = "",
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  onClick,
}: ProjectCardProps) {
  const detailsId = `project-details-${project.id}`;
  const cardTransition = {
    opacity: {
      duration: reducedMotion ? 0 : 0.4,
      delay: reducedMotion ? 0 : index * 0.06,
    },
    y: {
      duration: reducedMotion ? 0 : 0.4,
      delay: reducedMotion ? 0 : index * 0.06,
    },
    layout: { duration: reducedMotion ? 0 : 0.35, ease: "easeOut" as const },
  };

  return (
    <motion.article
      layout={!reducedMotion}
      layoutId={`project-card-${project.id}`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={cardTransition}
      data-project-card
      data-expanded={expanded}
      onPointerEnter={() => onPointerEnter(project.id)}
      onPointerLeave={() => onPointerLeave(project.id)}
      onFocusCapture={() => onFocus(project.id)}
      onBlurCapture={(event) => onBlur(project.id, event)}
      onClick={(event) => onClick(project.id, event)}
      className={`project-card relative w-full overflow-hidden rounded-[8px] border border-[var(--project-card-border)] bg-[var(--project-card-bg)] shadow-[0_10px_30px_rgba(0,0,0,0.12)] ${
        expanded
          ? "flex min-h-[520px] flex-col md:min-h-[440px] md:flex-row"
          : "h-[420px]"
      } ${className}`}
    >
      <motion.button
        layout={!reducedMotion}
        type="button"
        aria-label={`${expanded ? "Collapse" : "Expand"} ${project.title} project details`}
        aria-expanded={expanded}
        aria-controls={expanded ? detailsId : undefined}
        className={`relative block shrink-0 text-left ${
          expanded
            ? "h-[240px] w-full md:h-auto md:min-h-[440px] md:w-[40%]"
            : "h-full w-full"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-0 ${
            expanded ? "h-full" : "h-[58%]"
          }`}
        >
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-left"
          />
        </div>

        {!expanded && (
          <div className="absolute inset-x-0 bottom-0 flex h-[42%] flex-col justify-center gap-2 border-t border-[var(--project-card-border)] bg-[var(--project-card-bg)] px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-sans text-xl font-semibold tracking-tight text-[var(--project-card-title)]">
                {project.title}
              </h3>
              <span className="shrink-0 text-[11px] font-mono uppercase tracking-wider text-[var(--project-card-muted)]">
                {project.year}
              </span>
            </div>
            <p className="line-clamp-1 text-sm leading-relaxed text-[var(--project-card-muted)]">
              {project.tagline}
            </p>
          </div>
        )}
      </motion.button>

      {expanded && (
        <motion.div
          layout={!reducedMotion}
          id={detailsId}
          className="flex min-w-0 flex-1 flex-col gap-3 bg-[var(--project-panel)] p-5 font-sans text-[var(--project-panel-text)] sm:p-6"
        >
          <div className="flex shrink-0 items-center justify-between gap-3">
            <h3 className="min-w-0 truncate font-sans text-xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <span className="shrink-0 text-xs font-mono uppercase tracking-wider text-[var(--project-panel-description)]">
              {project.year}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--project-panel-description)]">
            {renderDescription(project.description)}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <TechStackPill key={tag} name={tag} />
            ))}
          </div>

          <div className="mt-auto flex shrink-0 flex-wrap gap-2 pt-1">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--project-accent)] px-3 py-2 text-xs font-semibold text-[var(--project-accent-ink)] transition-colors hover:bg-[var(--project-accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--project-accent)]"
              >
                Live demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--project-github-border)] px-3 py-2 text-xs font-semibold text-[var(--project-panel-text)] transition-colors hover:border-[var(--project-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--project-accent)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            {project.links.caseStudy && (
              <a
                href={project.links.caseStudy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--project-github-border)] px-3 py-2 text-xs font-semibold text-[var(--project-panel-text)] transition-colors hover:border-[var(--project-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--project-accent)]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Case study
              </a>
            )}
          </div>
        </motion.div>
      )}
    </motion.article>
  );
}

function splitIntoRows(projectList: Project[]) {
  const rows: Project[][] = [];
  for (let index = 0; index < projectList.length; index += 3) {
    rows.push(projectList.slice(index, index + 3));
  }
  return rows;
}

export default function WorkSection() {
  const [filter, setFilter] = useState<"All" | ProjectFilterCategory>("All");
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [focusedCardId, setFocusedCardId] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;
  const gridRef = useRef<HTMLDivElement>(null);
  const hoverIntentTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverIntentProjectId = useRef<string | null>(null);
  const pointerPosition = useRef<{ x: number; y: number } | null>(null);
  const lastPointerMoveAt = useRef(0);
  const lastLayoutChangeAt = useRef(0);

  const featuredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          project.featured &&
          (filter === "All" || project.filterGroup === filter)
      ),
    [filter]
  );
  const projectRows = useMemo(
    () => splitIntoRows(featuredProjects),
    [featuredProjects]
  );
  const activeProjectId = activeCardId ?? focusedCardId;

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: none)");
    const updateTouchMode = () => setIsTouchDevice(hoverQuery.matches);
    updateTouchMode();
    hoverQuery.addEventListener("change", updateTouchMode);
    return () => hoverQuery.removeEventListener("change", updateTouchMode);
  }, []);

  useEffect(() => {
    const visibleIds = new Set(featuredProjects.map((project) => project.id));
    if (activeCardId && !visibleIds.has(activeCardId)) setActiveCardId(null);
    if (focusedCardId && !visibleIds.has(focusedCardId)) {
      setFocusedCardId(null);
    }
  }, [activeCardId, featuredProjects, focusedCardId]);

  useEffect(() => {
    if (!isTouchDevice || !activeCardId) return;

    const closeOnOutsideTap = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        gridRef.current?.contains(event.target)
      ) {
        return;
      }

      setActiveCardId(null);
      setFocusedCardId(null);
      lastLayoutChangeAt.current = Date.now();
    };

    document.addEventListener("pointerdown", closeOnOutsideTap);
    return () => document.removeEventListener("pointerdown", closeOnOutsideTap);
  }, [activeCardId, isTouchDevice]);

  useEffect(
    () => () => {
      if (hoverIntentTimer.current) clearTimeout(hoverIntentTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    []
  );

  const handleGridPointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerPosition.current = { x: event.clientX, y: event.clientY };
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleGridPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerPosition.current = { x: event.clientX, y: event.clientY };
    lastPointerMoveAt.current = Date.now();
  };

  const handleGridPointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isTouchDevice) return;
    pointerPosition.current = { x: event.clientX, y: event.clientY };
    if (hoverIntentTimer.current) {
      clearTimeout(hoverIntentTimer.current);
      hoverIntentTimer.current = null;
      hoverIntentProjectId.current = null;
    }
    closeTimer.current = setTimeout(() => {
      const bounds = gridRef.current?.getBoundingClientRect();
      const pointer = pointerPosition.current;
      if (
        bounds &&
        pointer &&
        pointer.x >= bounds.left &&
        pointer.x <= bounds.right &&
        pointer.y >= bounds.top &&
        pointer.y <= bounds.bottom
      ) {
        closeTimer.current = null;
        return;
      }
      lastLayoutChangeAt.current = Date.now();
      setActiveCardId(null);
      closeTimer.current = null;
    }, 150);
  };

  const handleCardPointerEnter = (projectId: string) => {
    if (isTouchDevice) return;
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (
      activeProjectId &&
      Date.now() - lastLayoutChangeAt.current < 400 &&
      lastPointerMoveAt.current <= lastLayoutChangeAt.current
    ) {
      return;
    }
    if (hoverIntentTimer.current) clearTimeout(hoverIntentTimer.current);
    hoverIntentProjectId.current = null;
    if (activeCardId === projectId) return;
    hoverIntentProjectId.current = projectId;
    hoverIntentTimer.current = setTimeout(() => {
      lastLayoutChangeAt.current = Date.now();
      setActiveCardId(projectId);
      hoverIntentTimer.current = null;
      hoverIntentProjectId.current = null;
    }, 100);
  };

  const handleCardPointerLeave = (projectId: string) => {
    if (hoverIntentProjectId.current !== projectId) return;
    if (hoverIntentTimer.current) clearTimeout(hoverIntentTimer.current);
    hoverIntentTimer.current = null;
    hoverIntentProjectId.current = null;
  };

  const handleCardFocus = (projectId: string) => {
    if (hoverIntentTimer.current) clearTimeout(hoverIntentTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    hoverIntentProjectId.current = null;
    lastLayoutChangeAt.current = Date.now();
    setFocusedCardId(projectId);
    setActiveCardId(null);
  };

  const handleCardBlur = (
    projectId: string,
    event: FocusEvent<HTMLElement>
  ) => {
    if (
      !(event.relatedTarget instanceof Node) ||
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      lastLayoutChangeAt.current = Date.now();
      setFocusedCardId((current) => (current === projectId ? null : current));
    }
  };

  const handleCardClick = (
    projectId: string,
    event: MouseEvent<HTMLElement>
  ) => {
    if (!isTouchDevice) return;
    if (event.target instanceof Element && event.target.closest("a")) {
      return;
    }
    if (hoverIntentTimer.current) clearTimeout(hoverIntentTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    hoverIntentProjectId.current = null;
    lastLayoutChangeAt.current = Date.now();
    setFocusedCardId(null);
    setActiveCardId((current) => (current === projectId ? null : projectId));
  };

  return (
    <section
      id="work"
      className="bg-[var(--project-section-bg)] py-20 md:py-28 px-5 md:px-10 border-t border-black/5 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: reducedMotion ? 0 : 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[var(--project-section-title)]">
              crafted with <span className="text-[var(--project-section-accent)]">love</span>.
            </h2>
            <p className="text-lg md:text-2xl text-[var(--project-section-muted)] font-medium mt-2">
              selected AI/ML &amp; full-stack builds
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  aria-pressed={active}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--project-accent)] text-[var(--project-accent-ink)]"
                      : "border border-[var(--project-card-border)] bg-[var(--project-grid-bg)] text-[var(--project-section-title)] hover:bg-[var(--project-card-bg)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="rounded-xl bg-[var(--project-grid-bg)] p-4 shadow-[0_14px_36px_rgba(12,18,12,0.12)] sm:p-6 md:p-8">
          <LayoutGroup id="work-projects">
            <div
              ref={gridRef}
              className="space-y-6"
              onPointerEnter={handleGridPointerEnter}
              onPointerMove={handleGridPointerMove}
              onPointerLeave={handleGridPointerLeave}
            >
              {projectRows.map((row, rowIndex) => {
                const activeProject = row.find(
                  (project) => project.id === activeProjectId
                );
                const orderedProjects = activeProject
                  ? [
                      activeProject,
                      ...row.filter(
                        (project) => project.id !== activeProject.id
                      ),
                    ]
                  : row;

                return (
                  <motion.div
                    layout={!reducedMotion}
                    key={row[0].id}
                    className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                    transition={{
                      layout: {
                        duration: reducedMotion ? 0 : 0.35,
                        ease: "easeOut",
                      },
                    }}
                  >
                    {orderedProjects.map((project, index) => {
                      const expanded = project.id === activeProjectId;
                      return (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          expanded={expanded}
                          reducedMotion={reducedMotion}
                          index={index + rowIndex * 3}
                          className={expanded ? "col-span-full" : ""}
                          onPointerEnter={handleCardPointerEnter}
                          onPointerLeave={handleCardPointerLeave}
                          onFocus={handleCardFocus}
                          onBlur={handleCardBlur}
                          onClick={handleCardClick}
                        />
                      );
                    })}
                  </motion.div>
                );
              })}
            </div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
}
