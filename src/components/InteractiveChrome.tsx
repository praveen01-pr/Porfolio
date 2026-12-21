"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { RollingText } from "./RollingText";

function MagneticIconLink({
  href,
  label,
  children,
  external = true,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.35);
    y.set(dy * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200/90 bg-white/85 text-[#404040] shadow-xs backdrop-blur-md transition-colors hover:border-indigo-400 hover:text-indigo-700"
    >
      {children}
    </motion.a>
  );
}

export function InteractiveChrome() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const [enabled, setEnabled] = useState(false);
  const [cursorHidden, setCursorHidden] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
      const target = e.target as HTMLElement | null;
      const disabledTarget = target?.closest(
        'input, textarea, select, [data-cursor="disable"]'
      );
      setCursorHidden(Boolean(disabledTarget));
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  return (
    <>
      {/* Top Scroll Progress Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-indigo-600 via-violet-500 to-indigo-400"
      />

      {/* Custom Soft Indigo Cursor Halo (Desktop Fine Pointer Only) */}
      {enabled && !prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          animate={{
            scale: cursorHidden ? 0 : 1,
            opacity: cursorHidden ? 0 : 1,
          }}
          transition={{ duration: 0.18 }}
          className="pointer-events-none fixed top-0 left-0 z-[55] hidden h-10 w-10 rounded-full border border-indigo-400/45 bg-indigo-500/10 shadow-[0_0_24px_rgba(79,70,229,0.22)] backdrop-blur-[1px] lg:block"
        />
      ) : null}

      {/* Fixed Bottom-Left Magnetic Social Rail */}
      <aside
        aria-label="Quick social links"
        className="fixed bottom-7 left-7 z-40 hidden flex-col gap-3 lg:flex"
      >
        <MagneticIconLink href={PROFILE.github} label="GitHub Profile">
          <GithubIcon className="h-4 w-4" aria-hidden="true" />
        </MagneticIconLink>
        <MagneticIconLink href={PROFILE.linkedin} label="LinkedIn Profile">
          <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
        </MagneticIconLink>
        <MagneticIconLink
          href={`mailto:${PROFILE.email}`}
          label="Email Praveen"
          external={false}
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
        </MagneticIconLink>
      </aside>

      {/* Fixed Bottom-Right Rolling Resume Pill */}
      <div className="fixed right-7 bottom-7 z-40 hidden lg:block">
        <a
          href={PROFILE.resumePath}
          download={PROFILE.resumeFilename}
          className="group inline-flex items-center gap-2.5 rounded-full border border-neutral-200/90 bg-white/90 px-4 py-2.5 text-xs font-semibold tracking-[0.2em] text-[#171717] uppercase shadow-sm backdrop-blur-md transition-all hover:border-indigo-300 hover:shadow-md"
        >
          <RollingText text="RESUME" />
          <FileText
            className="h-3.5 w-3.5 text-indigo-600 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </>
  );
}
