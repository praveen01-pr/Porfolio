"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-neutral-200/70 bg-[#F8F9FB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Accent Column: Minimal Typographic Index & Context */}
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
              About Me
            </p>
            <div className="mt-6 space-y-4 border-l-2 border-indigo-200 pl-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  Degree
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#171717]">
                  B.Tech CSE (Data Science)
                </p>
                <p className="text-xs text-[#525252]">
                  Malla Reddy University · CGPA 8.7
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  Focus Areas
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#171717]">
                  Full-Stack · AI/ML · Data Analytics
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#737373]">
                  Languages
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#404040]">
                  {PROFILE.languages.join(" · ")}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Large Editorial Statement (matches reference visual rhythm) */}
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl font-semibold leading-[1.35] tracking-tight text-[#171717] sm:text-3xl lg:text-[2.1rem]"
            >
              {PROFILE.summary}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-3xl text-base leading-relaxed text-[#525252] sm:text-lg"
            >
              From building end-to-end accommodation platforms with{" "}
              <span className="font-semibold text-indigo-700">
                React, Spring Boot, and MongoDB
              </span>{" "}
              to fine-tuning{" "}
              <span className="font-semibold text-indigo-700">
                ViT-GPT2 vision-language models with LoRA
              </span>{" "}
              and automating KPI dashboards in Python, I enjoy turning computer
              science fundamentals and messy data into dependable real-world
              software.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
