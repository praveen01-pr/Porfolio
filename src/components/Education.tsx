"use client";

import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-b border-neutral-200/70 bg-[#F8F9FB] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Academic Background
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-5xl">
            EDUCATION
          </h2>
        </Reveal>

        <div className="mt-10 space-y-6">
          {EDUCATION.map((edu) => (
            <Reveal key={edu.degree} delay={0.08}>
              <article className="group relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:border-indigo-200 hover:shadow-md sm:p-9">
                {/* Architectural corner accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t-2 border-l-2 border-indigo-200 transition-colors group-hover:border-indigo-600"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r-2 border-b-2 border-indigo-200 transition-colors group-hover:border-indigo-600"
                />

                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-105">
                      <GraduationCap className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight text-[#171717] sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-indigo-600">
                        {edu.institution}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#737373]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                          {edu.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                          {edu.duration} · Graduated: {edu.graduated}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 self-start rounded-2xl border border-indigo-100 bg-indigo-50/70 px-6 py-4 sm:self-center">
                    <Award className="h-6 w-6 text-indigo-600" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-700">
                        CGPA
                      </p>
                      <p className="text-2xl font-extrabold text-[#171717]">
                        {edu.cgpa}
                        <span className="text-xs font-medium text-[#737373]">
                          {" "}
                          / 10
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
