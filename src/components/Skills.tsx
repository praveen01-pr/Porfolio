"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";
import { TechSpheres3D } from "./TechSpheres3D";

const HUD_PANELS = [
  {
    id: "engineering",
    title: "FULL-STACK DEVELOPMENT",
    subtitle: "Responsive Web Apps & RESTful Backends",
    description:
      "Designing interactive React interfaces paired with Spring Boot and Flask APIs, backed by structured MongoDB and MySQL data schemas.",
    categories: SKILL_CATEGORIES.filter((c) =>
      ["programming", "frontend", "backend", "databases"].includes(c.id)
    ),
  },
  {
    id: "ai-ml",
    title: "AI & VISION-LANGUAGE",
    subtitle: "Transformers, LoRA Fine-Tuning & Inference",
    description:
      "Fine-tuning ViT-GPT2 with LoRA (PEFT) under tight GPU budgets, switching seamlessly with BLIP fallbacks, and evaluating with SacreBLEU & ROUGE-L.",
    categories: SKILL_CATEGORIES.filter((c) => c.id === "ai-data"),
  },
  {
    id: "analytics",
    title: "DATA ANALYTICS & WORKFLOWS",
    subtitle: "Automation, EDA, KPIs & Agile Delivery",
    description:
      "Building Python data cleaning pipelines, automated reporting workflows, Tableau KPI dashboards, and reliable SDLC / Agile engineering practices.",
    categories: SKILL_CATEGORIES.filter((c) => c.id === "tools"),
  },
];

export function Skills() {
  const [activeId, setActiveId] = useState<string>("engineering");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-neutral-200/70 bg-white pt-24 pb-14 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Part 1: "WHAT I DO" + Interactive HUD Accordion */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Oversized Display Heading */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Capabilities & Skills
            </p>
            <h2 className="mt-4 text-5xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-6xl lg:text-[4.5rem] lg:leading-[0.95]">
              WHAT
              <span className="mt-1 block italic text-indigo-600">I DO</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#737373] sm:text-base">
              Hover or select any capability panel to inspect the verified
              languages, frameworks, AI/ML tools, and engineering practices from
              my projects and internship.
            </p>
          </Reveal>

          {/* Right: HUD-Framed Interactive Accordion */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative p-1">
              <div className="space-y-4">
                {HUD_PANELS.map((panel) => {
                  const isOpen = activeId === panel.id;
                  const combinedSkills = Array.from(
                    new Set(panel.categories.flatMap((c) => c.skills))
                  );

                  return (
                    <div
                      key={panel.id}
                      onMouseEnter={() => setActiveId(panel.id)}
                      onClick={() => setActiveId(panel.id)}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(panel.id);
                        }
                      }}
                      className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-indigo-300 bg-[#F8F9FB] shadow-[0_14px_34px_-16px_rgba(79,70,229,0.22)]"
                          : "border-dashed border-neutral-300 bg-white hover:border-indigo-200"
                      }`}
                    >
                      {/* L-Shaped Architectural Corner Brackets */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t-2 border-l-2 transition-colors ${
                          isOpen ? "border-indigo-600" : "border-neutral-300"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t-2 border-r-2 transition-colors ${
                          isOpen ? "border-indigo-600" : "border-neutral-300"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 transition-colors ${
                          isOpen ? "border-indigo-600" : "border-neutral-300"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-2 bottom-2 h-2.5 w-2.5 border-r-2 border-b-2 transition-colors ${
                          isOpen ? "border-indigo-600" : "border-neutral-300"
                        }`}
                      />

                      <div className="p-6 sm:p-7">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-lg font-extrabold tracking-tight text-[#171717] uppercase sm:text-xl">
                              {panel.title}
                            </h3>
                            <p className="mt-1 font-mono text-xs font-medium text-indigo-600">
                              {panel.subtitle}
                            </p>
                          </div>

                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 ${
                              isOpen
                                ? "rotate-180 border-indigo-200 bg-indigo-600 text-white"
                                : "border-neutral-200 bg-white text-[#525252]"
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#525252]">
                          {panel.description}
                        </p>

                        {/* Smooth Expandable Skillset & Tools */}
                        <motion.div
                          initial={false}
                          animate={{
                            height: isOpen ? "auto" : 0,
                            opacity: isOpen ? 1 : 0,
                            marginTop: isOpen ? 18 : 0,
                          }}
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="overflow-hidden"
                        >
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#737373]">
                            Skillset &amp; Tools
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {combinedSkills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-indigo-100 bg-white px-3 py-1 text-xs font-medium text-[#171717] shadow-2xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Part 2: "MY TECHSTACK" Interactive 3D Physics Spheres */}
        <div className="relative mt-16 border-t border-neutral-200/80 pt-14">
          <div className="relative flex flex-col items-center justify-center text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Interactive 3D Constellation
            </p>
            <h3 className="mt-3 text-4xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-6xl lg:text-7xl">
              MY TECHSTACK
            </h3>
            <p className="mt-2 text-xs text-[#737373] sm:text-sm">
              Move your cursor across the spheres to interact with the stack.
            </p>
          </div>

          <div className="mt-6">
            <TechSpheres3D />
          </div>
        </div>
      </div>
    </section>
  );
}
