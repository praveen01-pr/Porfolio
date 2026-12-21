"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";
import { RollingText } from "./RollingText";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; offerMailto?: boolean };

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Hi Praveen,\n\n${message}\n\nBest,\n${name}${email ? ` (${email})` : ""}`
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        code?: string;
      };

      if (!res.ok || !data.ok) {
        setSubmitState({
          status: "error",
          message: data.error || "Unable to send message right now.",
          offerMailto: data.code === "MAIL_NOT_CONFIGURED",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data.message || "Thank you! Your message has been sent successfully.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while sending your message. Please try again.",
        offerMailto: true,
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-b border-neutral-200/70 bg-[#F8F9FB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Contact
          </p>
          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-[#171717] uppercase sm:text-5xl lg:text-6xl">
            Have an idea?{" "}
            <span className="text-indigo-600">
              Let&apos;s build something meaningful.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Editorial Link Columns */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#737373]">
                  Email
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-lg font-semibold text-[#171717] transition-colors hover:text-indigo-700"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-[#404040] transition-colors hover:border-indigo-300 hover:text-indigo-700"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#737373]">
                  Phone &amp; Location
                </p>
                <p className="mt-1.5 text-base font-medium text-[#171717]">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="hover:text-indigo-700"
                  >
                    {PROFILE.phone}
                  </a>{" "}
                  · <span className="text-[#525252]">{PROFILE.location}</span>
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-neutral-200 pt-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#737373]">
                Social
              </p>
              <div className="flex flex-col">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-neutral-200 py-3.5 text-base font-semibold text-[#171717] transition-colors hover:border-indigo-400 hover:text-indigo-700"
                >
                  <RollingText text="GitHub" />
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-neutral-200 py-3.5 text-base font-semibold text-[#171717] transition-colors hover:border-indigo-400 hover:text-indigo-700"
                >
                  <RollingText text="LinkedIn" />
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Architectural Form Panel */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="relative rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs sm:p-8"
            >
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  maxLength={160}
                  placeholder="Role opportunity, collaboration, or project"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#525252]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={4000}
                  placeholder="Tell me about the role, idea, or project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 bg-[#F8F9FB] px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>

              {submitState.status === "success" ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === "error" ? (
                <div
                  role="alert"
                  className="mt-5 space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{submitState.message}</span>
                  </div>
                  {submitState.offerMailto ? (
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-semibold text-amber-950 transition-colors hover:bg-amber-100"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Pre-filled Email</span>
                    </a>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] text-[#737373]">
                  Direct:{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#404040] underline decoration-neutral-300 underline-offset-2 hover:text-indigo-700"
                  >
                    {PROFILE.email}
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {submitState.status === "submitting"
                      ? "Sending..."
                      : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
