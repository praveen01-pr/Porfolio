"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Hero3DScene } from "./Hero3DScene";
import { RollingText } from "./RollingText";

const ROLES = [
  { top: "SOFTWARE", bottom: "DEVELOPER" },
  { top: "AI / ML", bottom: "ENGINEER" },
  { top: "FULL-STACK", bottom: "BUILDER" },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  const currentRole = ROLES[roleIndex];

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden border-b border-neutral-200/70 bg-white bg-subtle-grid"
    >
      {/* Ambient Rotating Blurred Orbs (Light-Mode Editorial Depth) */}
      <div
        aria-hidden="true"
        className="animate-orbit-slow pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-400/20 blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="animate-orbit-reverse pointer-events-none absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-violet-400/20 blur-[90px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        {/* Top Metadata Badge */}
        <motion.div
          {...fadeUp(0)}
          className="mb-4 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#525252] shadow-2xs backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            <span>{PROFILE.location} · B.Tech CS (Data Science)</span>
          </div>
          <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-[#737373] sm:inline">
            Portfolio / 2026
          </span>
        </motion.div>

        {/* Split 3-Part Editorial + 3D Composition */}
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Left Flank: Greeting & Name */}
          <div className="order-1 lg:col-span-4">
            <motion.p
              {...fadeUp(0.06)}
              className="text-lg font-light tracking-wide text-indigo-600 sm:text-xl"
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h2
              {...fadeUp(0.12)}
              className="mt-2 text-3xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-4xl lg:text-[2.75rem] lg:leading-[1.06]"
            >
              R. Praveen
              <span className="block text-[#171717]">Prakash</span>
            </motion.h2>

            <motion.h1
              {...fadeUp(0.18)}
              className="mt-5 text-base font-semibold text-[#262626] sm:text-lg"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-3 max-w-md text-sm leading-relaxed text-[#737373] sm:text-[15px]"
            >
              {PROFILE.supportingText}
            </motion.p>
          </div>

          {/* Center: Interactive 3D WebGL Sculpture */}
          <motion.div
            {...fadeUp(0.14)}
            className="order-2 lg:col-span-4"
          >
            <Hero3DScene />
          </motion.div>

          {/* Right Flank: Kinetic Dual-Layer Role Title + CTAs */}
          <div className="order-3 flex flex-col lg:col-span-4 lg:items-end lg:text-right">
            <motion.p
              {...fadeUp(0.1)}
              className="text-lg font-light tracking-wide text-indigo-600 sm:text-xl"
            >
              A Passionate
            </motion.p>

            {/* Masked Dual-Line Kinetic Role Switcher */}
            <div className="relative mt-2 h-[80px] w-full overflow-hidden sm:h-[98px]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={roleIndex}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { y: 36, opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { y: -36, opacity: 0 }
                  }
                  transition={{
                    duration: 0.42,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-3xl font-extrabold tracking-tight uppercase sm:text-4xl lg:text-[2.65rem] lg:leading-[1.06]"
                >
                  <span className="block bg-gradient-to-r from-[#171717] via-indigo-900 to-indigo-600 bg-clip-text text-transparent">
                    {currentRole.top}
                  </span>
                  <span className="block text-[#171717]">
                    {currentRole.bottom}
                  </span>
                </motion.div>
              </AnimatePresence>
              {/* Soft bottom gradient mask */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-4 bg-gradient-to-t from-white/80 to-transparent"
              />
            </div>

            {/* Action Buttons */}
            <motion.div
              {...fadeUp(0.26)}
              className="mt-6 flex flex-wrap items-center gap-3 lg:justify-end"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-all hover:bg-indigo-700"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="group inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-xs font-semibold tracking-wider text-[#171717] uppercase shadow-2xs transition-all hover:border-indigo-400 hover:text-indigo-700"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <RollingText text="Resume" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F8F9FB] px-4 py-3 text-xs font-semibold tracking-wider text-[#404040] uppercase transition-colors hover:border-indigo-300 hover:bg-white hover:text-indigo-700"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Mobile/Tablet Social Row (since fixed side rail shows on lg:) */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-6 flex items-center gap-2.5 lg:hidden"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#171717]"
              >
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#171717]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Cue */}
        <motion.div
          {...fadeUp(0.36)}
          className="mt-6 flex items-center justify-center lg:mt-4"
        >
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#737373] uppercase transition-colors hover:text-indigo-700"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
