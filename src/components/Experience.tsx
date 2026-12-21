"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });
  const beamHeight = useTransform(smoothProgress, [0, 1], ["12%", "100%"]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-neutral-200/70 bg-[#F8F9FB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Gradient Display Heading (matches reference) */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Career &amp; Experience
          </p>
          <h2 className="mt-3 bg-gradient-to-b from-[#171717] via-[#2e2a5c] to-indigo-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent uppercase sm:text-5xl lg:text-6xl">
            My Career &amp; Experience
          </h2>
        </Reveal>

        {/* Scroll-Scrubbed Glowing Timeline */}
        <div ref={containerRef} className="relative mt-16 sm:mt-20">
          {/* Background track spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3 w-[2px] bg-neutral-200 lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Active scroll-grown glowing beam + pulsing orb */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? { height: "100%" } : { height: beamHeight }}
            className="absolute top-0 left-3 w-[3px] bg-gradient-to-b from-indigo-600 via-violet-500 to-indigo-400 lg:left-1/2 lg:-translate-x-1/2"
          >
            <span className="animate-pulse-glow absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-indigo-600" />
          </motion.div>

          <div className="space-y-16">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={`${exp.organization}-${idx}`}>
                <article className="relative grid gap-8 pl-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pl-0">
                  {/* Left Side: Role, Organization & Oversized Duration Marker */}
                  <div className="lg:col-span-5 lg:pr-10 lg:text-right">
                    <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-indigo-700">
                      Internship
                    </span>
                    <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-indigo-600">
                      {exp.organization}
                    </p>
                    <p className="mt-4 font-mono text-2xl font-extrabold tracking-tight text-[#171717]/85 sm:text-3xl">
                      {exp.duration}
                    </p>
                  </div>

                  {/* Center spacer for glowing spine */}
                  <div className="hidden lg:col-span-2 lg:block" />

                  {/* Right Side: Responsibilities & Tech Stack */}
                  <div className="lg:col-span-5 lg:pl-4">
                    <div className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:border-indigo-200 hover:shadow-md sm:p-7">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#737373]">
                        Responsibilities &amp; Outcomes
                      </h4>
                      <ul className="mt-4 space-y-3">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[#404040]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2 border-t border-neutral-100 pt-4">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 font-mono text-[11px] font-medium text-indigo-800"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
