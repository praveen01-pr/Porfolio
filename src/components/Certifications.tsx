"use client";

import { Award, Users } from "lucide-react";
import { CERTIFICATIONS, LEADERSHIP } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-neutral-200/70 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Credentials &amp; Leadership
          </p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-5xl">
            CERTIFICATIONS <span className="text-indigo-600">&amp;</span> IMPACT
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Certifications */}
          <Reveal>
            <div className="h-full rounded-2xl border border-neutral-200/90 bg-[#F8F9FB] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-2xs">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold tracking-tight text-[#171717] uppercase">
                  Certifications
                </h3>
              </div>

              <ul className="mt-6 space-y-3.5">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={`${cert.title}-${cert.issuer}`}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-neutral-200/90 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-xs"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#171717] group-hover:text-indigo-700 transition-colors">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#737373]">
                        Issued by {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700">
                      {cert.issuer.split(" ")[0]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Leadership & Achievements */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-neutral-200/90 bg-[#F8F9FB] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-2xs">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold tracking-tight text-[#171717] uppercase">
                  Leadership &amp; Achievements
                </h3>
              </div>

              <ul className="mt-6 space-y-3.5">
                {LEADERSHIP.map((item) => (
                  <li
                    key={item.title}
                    className="group rounded-xl border border-neutral-200/90 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-xs"
                  >
                    <p className="text-sm font-bold text-[#171717] group-hover:text-indigo-700 transition-colors">
                      {item.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-indigo-600">
                      {item.issuer}
                    </p>
                    {item.detail ? (
                      <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                        {item.detail}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
