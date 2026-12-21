"use client";

import Image from "next/image";
import { useState } from "react";
import { Globe, Lock } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

const PROJECT_MEDIA: Record<
  ProjectItem["thumbnailVariant"],
  { src: string; alt: string; urlLabel: string }
> = {
  "pg-made-eazy": {
    src: "/projects/pg-made-eazy.jpg",
    alt: "PG Made Eazy live web application interface",
    urlLabel: "p-gmade-eazyyy.vercel.app",
  },
  "caption-ai": {
    src: "/projects/caption-ai.jpg",
    alt: "CaptionAI image caption generator live interface",
    urlLabel: "caption-ai-alpha.vercel.app",
  },
  aviation: {
    src: "/projects/aviation-analytics.jpg",
    alt: "Aviation Crash Data Analytics dashboard visualization",
    urlLabel: "aviation-analytics.ipynb",
  },
  youtube: {
    src: "/projects/youtube-analytics.jpg",
    alt: "YouTube Analytics Tableau and Python dashboard",
    urlLabel: "youtube-analytics.twbx",
  },
};

export function ProjectThumbnail({
  variant,
}: {
  variant: ProjectItem["thumbnailVariant"];
}) {
  const media = PROJECT_MEDIA[variant];
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex w-full flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-[#F8F9FB] shadow-xs">
      {/* Realistic Browser / Window Chrome Bar */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 bg-white px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex max-w-[70%] items-center gap-1.5 rounded-md border border-neutral-200/80 bg-[#F8F9FB] px-2.5 py-0.5 font-mono text-[10px] text-[#525252]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-indigo-600" aria-hidden="true" />
          <span className="truncate">{media.urlLabel}</span>
        </div>
        <Globe className="h-3 w-3 text-neutral-400" aria-hidden="true" />
      </div>

      {/* 16:10 Realistic Screen Capture */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        {!imgError ? (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="(max-width: 768px) 90vw, (max-width: 1200px) 46vw, 420px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-6 text-center">
            <p className="font-mono text-xs font-semibold text-indigo-700">
              {media.urlLabel}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
