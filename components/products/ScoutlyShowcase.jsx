"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { bricolage } from "@/lib/fonts";
import { SCOUTLY_URL } from "@/lib/content";

// Scoutly in its own look: off-white paper, thick black outlines, hard
// shadows and the site's yellow / pink / blue / green "beats".
const PAPER = "#F9FAF9";
const INK = "#141414";
const YELLOW = "#FBE74E";
const PINK = "#FFCADC";
const BLUE = "#9DC4F4";
const GREEN = "#A9E7B9";
const CHAT = "#E2F2E5";

const beats = [
  { tag: "Simple", color: YELLOW, title: "Send your resume. That's it.", body: "Drop it on WhatsApp, or just tell Scoutly about your work." },
  { tag: "Specific", color: BLUE, title: "Startups that fit, with a real reason.", body: "Each match has a fit label and a one-line reason from your own work." },
  { tag: "Yours", color: GREEN, title: "Nothing goes out until you say SEND.", body: "You see the exact email. It goes from your own Gmail." },
];

const sources = ["Y Combinator", "Product Hunt", "TechCrunch", "Crunchbase", "Wellfound", "funding news", "careers pages", "founder posts"];

function ScoutlyMark({ className = "" }) {
  // The Scoutly mark: a ring with a gap and an arrow leaving through it.
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="11" strokeDasharray="52 17.1" />
      <path d="M14 18 L25 7 M17.5 7 H25 V14.5" />
    </svg>
  );
}

function Pop({ children, delay = 0, rotate = 0, className = "", as = "div", style }) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      style={style}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 30, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 140, damping: 16, delay }}
    >
      {children}
    </M>
  );
}

export default function ScoutlyShowcase() {
  return (
    <section aria-labelledby="scoutly-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div
        className={`${bricolage.className} relative overflow-hidden rounded-[28px] border-[3px] px-5 py-7 shadow-[5px_5px_0_#141414] sm:px-10 sm:py-12 sm:shadow-[8px_8px_0_#141414] lg:px-14 dark:shadow-[5px_5px_0_#FBE74E] sm:dark:shadow-[8px_8px_0_#FBE74E]`}
        style={{ background: PAPER, color: INK, borderColor: INK }}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">02 · Founder · live</span>
          <span
            className="inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-xs font-bold"
            style={{ background: CHAT, borderColor: INK }}
          >
            <span className="relative flex h-2 w-2">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            Live on WhatsApp
          </span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <ScoutlyMark className="h-9 w-9" />
              <h2 id="scoutly-heading" className="text-3xl font-extrabold tracking-tight">Scoutly</h2>
            </div>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em]">A talent agent on WhatsApp</p>

            <p className="mt-6 text-[clamp(1.75rem,7.8vw,2.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-[3.4rem]">
              It finds the startups.
              <br />
              It writes the email.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">You press SEND.</span>
                <span aria-hidden="true" className="absolute inset-x-[-4px] bottom-1 z-0 h-[38%] -rotate-1 rounded-sm" style={{ background: YELLOW }} />
              </span>
            </p>

            <p className="mt-6 max-w-md text-base leading-relaxed sm:text-lg" style={{ color: "#3a3a3a" }}>
              Scoutly finds early-stage startups that fit you, finds the right person to write to, and drafts a short
              email from your own work. Nothing goes out until you reply SEND.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SCOUTLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center gap-3 rounded-full border-[3px] px-7 text-base font-extrabold tracking-wide text-white shadow-[4px_4px_0_#141414] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#141414] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
                style={{ background: INK, borderColor: INK }}
              >
                <ScoutlyMark className="h-5 w-5" />
                Try Scoutly
              </a>
              <a
                href={SCOUTLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold underline decoration-2 underline-offset-4 hover:decoration-[#FBE74E]"
              >
                scoutlynow.in ↗
              </a>
            </div>
          </div>

          {/* Phones: the matches screen, big enough to read, with the site pinned behind */}
          <div className="relative pb-2 pt-2 sm:hidden">
            <Pop rotate={4} className="absolute right-0 top-0 w-[62%]">
              <div className="overflow-hidden rounded-xl border-[3px] bg-white shadow-[4px_4px_0_#141414]" style={{ borderColor: INK }}>
                <div className="flex items-center gap-1.5 border-b-[3px] px-2 py-1 text-[10px] font-bold" style={{ borderColor: INK, background: YELLOW }}>
                  <span className="h-2 w-2 rounded-full border-2" style={{ borderColor: INK }} />
                  scoutlynow.in
                </div>
                <Image src="/images/products/scoutly-hero.webp" alt="" width={1400} height={713} sizes="60vw" className="h-auto w-full" />
              </div>
            </Pop>
            <Pop rotate={-2} delay={0.12} className="relative ml-0 mt-14 w-[76%] max-w-[300px]">
              <figure className="overflow-hidden rounded-[22px] border-[3px] bg-white shadow-[5px_5px_0_#141414]" style={{ borderColor: INK }}>
                <Image
                  src="/images/products/scoutly-matches-phone.webp"
                  alt="Scoutly showing three startup matches, each with a fit label and a one-line reason."
                  width={345}
                  height={415}
                  sizes="300px"
                  className="h-auto w-full"
                />
                <figcaption className="border-t-[3px] px-3 py-2 text-xs font-bold" style={{ borderColor: INK, background: PINK }}>
                  Every match comes with a reason.
                </figcaption>
              </figure>
            </Pop>
          </div>

          {/* Tablets and up: stacked screenshots, like stickers */}
          <div className="relative hidden sm:block lg:col-span-6">
            <Pop rotate={-2}>
              <a
                href={SCOUTLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open scoutlynow.in"
                className="block overflow-hidden rounded-2xl border-[3px] bg-white shadow-[6px_6px_0_#141414] transition-transform hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
                style={{ borderColor: INK }}
              >
                <div className="flex items-center gap-2 border-b-[3px] px-3 py-2 text-[11px] font-bold" style={{ borderColor: INK, background: YELLOW }}>
                  <span className="h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: INK }} />
                  <span className="h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: INK }} />
                  <span className="ml-2">scoutlynow.in</span>
                </div>
                <Image
                  src="/images/products/scoutly-hero.webp"
                  alt="Scoutly's landing page: We find startups that fit you. We write the email. You click SEND."
                  width={1400}
                  height={713}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="h-auto w-full"
                />
              </a>
            </Pop>
            <Pop rotate={2.5} delay={0.15} className="relative -mt-6 ml-6 sm:-mt-10 sm:ml-16">
              <figure className="overflow-hidden rounded-2xl border-[3px] bg-white shadow-[6px_6px_0_#141414]" style={{ borderColor: INK }}>
                <Image
                  src="/images/products/scoutly-matches.webp"
                  alt="Scoutly showing three startup matches, each with a fit label and a one-line reason."
                  width={1220}
                  height={600}
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="h-auto w-full"
                />
                <figcaption className="border-t-[3px] px-3 py-2 text-xs font-bold" style={{ borderColor: INK, background: PINK }}>
                  Every match comes with a reason.
                </figcaption>
              </figure>
            </Pop>
          </div>
        </div>

        {/* The three beats */}
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {beats.map((b, i) => (
            <Pop
              key={b.tag}
              as="li"
              delay={0.08 * i}
              className="flex h-full flex-col rounded-2xl border-[3px] p-4 shadow-[4px_4px_0_#141414] sm:p-5"
              style={{ background: b.color, borderColor: INK }}
            >
                <span className="self-start rounded-full border-2 bg-white px-3 py-0.5 text-xs font-bold" style={{ borderColor: INK }}>
                  {i + 1} · {b.tag}
                </span>
                <p className="mt-3 text-lg font-extrabold leading-tight sm:mt-4 sm:text-xl">{b.title}</p>
                <p className="mt-2 text-sm leading-snug">{b.body}</p>
            </Pop>
          ))}
        </ol>

        {/* Sources ticker */}
        <div className="mt-10 overflow-hidden rounded-full border-[3px] py-2.5" style={{ borderColor: INK, background: "#fff" }}>
          <div className="scoutly-marquee flex w-max gap-8 whitespace-nowrap text-sm font-bold">
            {[...sources, ...sources].map((s, i) => (
              <span key={i} className="flex items-center gap-8" aria-hidden={i >= sources.length}>
                {s}
                <span aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: "#555" }}>
          TypeScript · Node 22 · Postgres · Redis · WhatsApp · Gmail API · LLM agents
        </p>
      </div>
    </section>
  );
}
