import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-bold text-[#171717]">{PROFILE.name}</p>
          <p className="mt-0.5 text-xs text-[#737373]">{PROFILE.title}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#525252] transition-colors hover:border-indigo-300 hover:text-indigo-700"
          >
            <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#525252] transition-colors hover:border-indigo-300 hover:text-indigo-700"
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-[#525252] transition-colors hover:border-indigo-300 hover:text-indigo-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-neutral-200/80 px-4 pt-6 sm:px-6 lg:px-8">
        <p className="text-xs text-[#737373]">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
