"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Cpu, Database, Sparkles, Terminal } from "lucide-react";

type WorkspaceTab = "fullstack" | "ai" | "data";

const TABS: {
  id: WorkspaceTab;
  label: string;
  file: string;
  badge: string;
  lines: { num: string; text: string; accent?: boolean }[];
}[] = [
  {
    id: "ai",
    label: "AI / ML",
    file: "caption_pipeline.py",
    badge: "ViT-GPT2 + LoRA",
    lines: [
      { num: "01", text: "from transformers import VisionEncoderDecoderModel" },
      { num: "02", text: "from peft import LoraConfig, get_peft_model" },
      { num: "03", text: "" },
      { num: "04", text: 'model = load_vit_gpt2("flickr30k-lora")', accent: true },
      { num: "05", text: "caption = generate_caption(image, fallback='BLIP')" },
      { num: "06", text: "metrics = evaluate(caption, ['SacreBLEU', 'ROUGE-L'])" },
    ],
  },
  {
    id: "fullstack",
    label: "Full-Stack",
    file: "BookingController.java",
    badge: "React · Spring Boot",
    lines: [
      { num: "01", text: '@RestController @RequestMapping("/api/bookings")' },
      { num: "02", text: "public class BookingController {" },
      { num: "03", text: "  private final MongoRepository repo;" },
      { num: "04", text: "  @PostMapping public ResponseEntity<?> create(" , accent: true },
      { num: "05", text: "    @RequestBody BookingRequest req) {" },
      { num: "06", text: "    return ResponseEntity.ok(service.book(req));" },
      { num: "07", text: "  }" },
      { num: "08", text: "}" },
    ],
  },
  {
    id: "data",
    label: "Data & BI",
    file: "kpi_automation.py",
    badge: "Python · Tableau",
    lines: [
      { num: "01", text: "import pandas as pd" },
      { num: "02", text: "" },
      { num: "03", text: "df = pd.read_csv('raw_analytics.csv')" },
      { num: "04", text: "clean_df = validate_and_clean(df)", accent: true },
      { num: "05", text: "kpi_summary = compute_engagement_kpis(clean_df)" },
      { num: "06", text: "export_for_tableau(kpi_summary)" },
    ],
  },
];

export function HeroWorkspaceVisual() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("ai");
  const prefersReducedMotion = useReducedMotion();
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Soft architectural backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-50/80 via-slate-50/60 to-transparent blur-2xl"
      />

      {/* Main Developer Workspace Card */}
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-[0_18px_45px_-18px_rgba(23,23,23,0.12)]">
        {/* Window Top Chrome */}
        <div className="flex items-center justify-between border-b border-neutral-200/80 bg-[#F8F9FB] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#737373]">
              <Terminal className="h-3 w-3 text-indigo-600" aria-hidden="true" />
              {current.file}
            </span>
          </div>
          <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-700">
            {current.badge}
          </span>
        </div>

        {/* Mode Switcher */}
        <div
          role="tablist"
          aria-label="Developer stack preview"
          className="flex gap-1 border-b border-neutral-100 bg-white px-4 py-2"
        >
          {TABS.map((tab) => {
            const selected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[#171717] text-white"
                    : "text-[#737373] hover:bg-neutral-100 hover:text-[#171717]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Code Surface */}
        <div className="bg-white px-4 py-5 font-mono text-[12px] leading-6 sm:px-5">
          {current.lines.map((line) => (
            <div
              key={`${current.id}-${line.num}`}
              className={`flex gap-4 rounded px-2 py-0.5 ${
                line.accent ? "bg-indigo-50/70" : ""
              }`}
            >
              <span className="select-none text-neutral-300">{line.num}</span>
              <span
                className={
                  line.accent
                    ? "font-medium text-indigo-900"
                    : "text-[#404040]"
                }
              >
                {line.text || "\u00A0"}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Stack Telemetry Bar */}
        <div className="grid grid-cols-3 divide-x divide-neutral-200/80 border-t border-neutral-200/80 bg-[#F8F9FB] text-center">
          <div className="px-3 py-3">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#171717]">
              <Code2 className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>Full-Stack</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#737373]">React · Spring Boot</p>
          </div>
          <div className="px-3 py-3">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#171717]">
              <Cpu className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>AI / Vision</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#737373]">PyTorch · ViT-GPT2</p>
          </div>
          <div className="px-3 py-3">
            <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#171717]">
              <Database className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>Data & DB</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#737373]">MongoDB · MySQL</p>
          </div>
        </div>
      </div>

      {/* Floating Micro-Badges */}
      <motion.div
        animate={
          prefersReducedMotion ? undefined : { y: [0, -5, 0] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-0"
      >
        <div className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 shadow-sm sm:absolute sm:-bottom-5 sm:-left-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-medium text-[#737373]">
              Malla Reddy University
            </p>
            <p className="text-xs font-semibold text-[#171717]">
              B.Tech CS (Data Science) · CGPA 8.7
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 shadow-sm sm:absolute sm:-top-4 sm:-right-3">
          <span className="h-2 w-2 rounded-full bg-indigo-600" />
          <span className="text-xs font-semibold text-[#171717]">
            Data Analyst Intern · GPA Educational Services
          </span>
        </div>
      </motion.div>
    </div>
  );
}
