"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { GithubIcon } from "./BrandIcons";
import { ProjectThumbnail } from "./ProjectThumbnail";
import { RollingText } from "./RollingText";

type FilterOption = "All" | ProjectItem["category"];
const FILTERS: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI / ML",
  "Data Analytics",
];

function ProjectShowcaseCard({
  project,
  index,
  horizontal = false,
}: {
  project: ProjectItem;
  index: number;
  horizontal?: boolean;
}) {
  const numLabel = String(index + 1).padStart(2, "0");
  const reverseCols = horizontal && index % 2 === 1;

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:border-indigo-300 hover:shadow-[0_18px_42px_-16px_rgba(79,70,229,0.16)] sm:p-6 ${
        horizontal
          ? "w-[86vw] shrink-0 sm:w-[680px] lg:w-[820px]"
          : "h-full"
      }`}
    >
      <div
        className={`grid items-center gap-6 ${
          horizontal ? "lg:grid-cols-12" : ""
        }`}
      >
        {/* Visual Preview (Browser-Framed Real Screenshot / UI) */}
        <div
          className={`relative ${
            horizontal
              ? reverseCols
                ? "lg:order-2 lg:col-span-6"
                : "lg:order-1 lg:col-span-6"
              : ""
          }`}
        >
          <ProjectThumbnail variant={project.thumbnailVariant} />
          {(project.liveUrl || project.githubUrl) ? (
            <a
              href={project.liveUrl ?? project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-indigo-200 bg-white/95 text-indigo-700 opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 hover:bg-indigo-600 hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        {/* Details Column */}
        <div
          className={`flex flex-col ${
            horizontal
              ? reverseCols
                ? "lg:order-1 lg:col-span-6"
                : "lg:order-2 lg:col-span-6"
              : ""
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-lg font-extrabold text-indigo-600">
              {numLabel}
            </span>
            <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
              {project.category}
            </span>
          </div>

          <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#171717] transition-colors group-hover:text-indigo-700">
            {project.title}
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-[#525252] sm:text-[13px]">
            {project.shortDescription}
          </p>

          <div className="mt-3 rounded-xl border border-neutral-200/80 bg-[#F8F9FB] p-2.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#737373]">
              Problem Solved
            </p>
            <p className="mt-0.5 text-xs leading-snug text-[#262626]">
              {project.problemSolved}
            </p>
          </div>

          <ul className="mt-3 space-y-1">
            {project.features.slice(0, 3).map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-xs leading-snug text-[#404040]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-neutral-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#404040]"
              >
                {tech}
              </span>
            ))}
          </div>

          {(project.liveUrl || project.githubUrl) ? (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  <RollingText text="Live Demo" />
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-indigo-300 hover:text-indigo-700"
                >
                  <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <RollingText text="GitHub" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const prefersReducedMotion = useReducedMotion();

  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxOffset, setMaxOffset] = useState<number>(1800);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const usePinnedHorizontal = filter === "All" && !prefersReducedMotion;

  useEffect(() => {
    if (!usePinnedHorizontal) return;
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const overflow =
        trackRef.current.scrollWidth - viewportRef.current.clientWidth;
      setMaxOffset(Math.max(0, overflow));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [usePinnedHorizontal]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxOffset]);

  return (
    <section
      id="projects"
      className="relative border-b border-neutral-200/70 bg-white"
    >
      {/* Header Row */}
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Featured Work
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-5xl lg:text-6xl">
              MY <span className="text-indigo-600">WORK</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#737373] sm:text-base">
              {usePinnedHorizontal
                ? "Scroll smoothly across full-stack, AI/ML, and analytics projects — or filter by domain."
                : "Selected full-stack, AI/ML, and data analytics projects."}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex w-fit flex-wrap gap-1.5 rounded-full border border-neutral-200 bg-[#F8F9FB] p-1"
          >
            {FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#171717] text-white shadow-2xs"
                      : "text-[#737373] hover:text-[#171717]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Scroll Track */}
      {usePinnedHorizontal ? (
        <>
          <div ref={wrapperRef} className="relative hidden lg:block lg:h-[220vh]">
            <div
              ref={viewportRef}
              className="sticky top-16 flex h-[calc(100vh-4rem)] items-center overflow-hidden border-t border-neutral-200/80 bg-[#F8F9FB]/55"
            >
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="flex items-center gap-8 px-20 xl:px-24"
              >
                {visibleProjects.map((project, idx) => (
                  <ProjectShowcaseCard
                    key={project.id}
                    project={project}
                    index={idx}
                    horizontal
                  />
                ))}
              </motion.div>
            </div>
          </div>

          {/* Mobile & Tablet Clean Grid */}
          <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 md:grid-cols-2 lg:hidden">
            {visibleProjects.map((project, idx) => (
              <ProjectShowcaseCard
                key={project.id}
                project={project}
                index={idx}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-24 sm:px-6 md:grid-cols-2 lg:px-10">
          {visibleProjects.map((project, idx) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>
      )}
    </section>
  );
}
