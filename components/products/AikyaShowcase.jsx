"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AikyaLogo, { AIKYA_LIME } from "./AikyaLogo";
import { geist, geistMono, instrumentSerif } from "@/lib/fonts";
import { AIKYA_URL, AIKYA_WAITLIST_URL } from "@/lib/content";

// Aikya as a product poster. One idea, big: the Orbit wordmark, the line,
// one action, and the real app rising out of a lime glow. A giant version of
// the logo's orbit sweeps across the whole poster with the spark riding it.
// Night Signal palette; stays dark in both site themes.
const BG = "#0A0A09";
const INK = "#ECEAE3";
const MUTED = "#8E8D86";

// The poster-sized orbit (viewBox 0 0 1200 800), tilted like the logo's.
const BIG_ORBIT = "M1180 250 A600 170 -10 1 1 20 470 A600 170 -10 1 1 1180 250";
const SPARK =
  "M0 -6.6L0.19 -5.2L0.5 -3.96L0.94 -2.89L1.5 -1.98L2.19 -1.24L3 -0.66L3.94 -0.25L5 0L3.94 0.25L3 0.66L2.19 1.24L1.5 1.98L0.94 2.89L0.5 3.96L0.19 5.2L0 6.6L-0.19 5.2L-0.5 3.96L-0.94 2.89L-1.5 1.98L-2.19 1.24L-3 0.66L-3.94 0.25L-5 0L-3.94 -0.25L-3 -0.66L-2.19 -1.24L-1.5 -1.98L-0.94 -2.89L-0.5 -3.96L-0.19 -5.2Z";

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")";

export default function AikyaShowcase() {
  const reduce = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section aria-labelledby="aikya-heading" className="scroll-mt-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div
        className={`${geist.className} relative isolate overflow-hidden rounded-[32px] border border-white/10`}
        style={{ background: BG, color: INK }}
      >
        {/* Glow the app rises out of */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[62%] -z-10 h-[620px] w-[1100px] -translate-x-1/2 rounded-[50%]"
          style={{ background: "radial-gradient(closest-side, rgba(204,255,61,0.22), rgba(204,255,61,0.06) 55%, transparent)" }}
        />
        {/* Film grain */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-screen" style={{ backgroundImage: grain }} />

        {/* The poster-sized orbit with the spark riding it */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="aikya-fade" x1="0" x2="1">
              <stop offset="0" stopColor="#CCFF3D" stopOpacity="0" />
              <stop offset="0.5" stopColor="#CCFF3D" stopOpacity="0.45" />
              <stop offset="1" stopColor="#CCFF3D" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={BIG_ORBIT} fill="none" stroke="rgba(236,234,227,0.16)" strokeWidth="1.2" />
          <path d="M1180 250 A600 170 -10 0 1 20 470" fill="none" stroke="url(#aikya-fade)" strokeWidth="1.2" />
          {reduce ? (
            <path d={SPARK} transform="translate(1040 180) scale(2.2)" fill={AIKYA_LIME} />
          ) : (
            <g>
              <path d={SPARK} transform="scale(2.2)" fill={AIKYA_LIME} />
              <animateMotion dur="18s" repeatCount="indefinite" path={BIG_ORBIT} />
            </g>
          )}
        </svg>

        {/* Poster frame */}
        <div
          className={`${geistMono.className} flex items-start justify-between px-6 pt-6 text-[10px] uppercase tracking-[0.2em] sm:px-10 sm:pt-8 sm:text-[11px]`}
          style={{ color: MUTED }}
        >
          <span>No. 01<span className="hidden sm:inline"> · Founder project</span></span>
          <a href={AIKYA_URL} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#ECEAE3]">
            tryaikya.com ↗
          </a>
        </div>
        <span
          aria-hidden="true"
          className={`${geistMono.className} absolute left-4 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] uppercase tracking-[0.3em] lg:block`}
          style={{ color: MUTED, writingMode: "vertical-rl" }}
        >
          An AI-native creator studio
        </span>
        <span
          aria-hidden="true"
          className={`${geistMono.className} absolute right-4 top-1/2 hidden -translate-y-1/2 text-[10px] uppercase tracking-[0.3em] lg:block`}
          style={{ color: MUTED, writingMode: "vertical-rl" }}
        >
          Invite-only beta · X first
        </span>

        {/* The poster */}
        <div className="flex flex-col items-center px-6 pt-8 text-center sm:px-10 sm:pt-16">
          <h2 id="aikya-heading" className="sr-only">Aikya</h2>
          <motion.div {...rise(0)} className="w-[min(560px,88%)]">
            <AikyaLogo className="h-auto w-full" />
          </motion.div>

          <motion.p {...rise(0.1)} className="mt-8 text-[1.9rem] font-medium leading-[1.05] tracking-[-0.035em] sm:mt-10 sm:text-5xl lg:text-[3.6rem]">
            One studio. Every platform.
            <br className="hidden sm:block" /> Every{" "}
            <span className={`${instrumentSerif.className} font-normal tracking-normal`}>format.</span>
          </motion.p>

          <motion.p {...rise(0.18)} className="mt-5 hidden max-w-xl text-[15px] leading-relaxed sm:block sm:text-lg" style={{ color: MUTED }}>
            It learns how you write from your own posts, then drafts posts and replies that sound like you, not like a bot.
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-8 flex flex-col items-center gap-3">
            <a
              href={AIKYA_WAITLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[54px] items-center gap-2 rounded-2xl px-8 text-base font-semibold text-[#0A0A09] shadow-[0_0_0_6px_rgba(204,255,61,0.12),0_18px_40px_-12px_rgba(204,255,61,0.55)] transition hover:-translate-y-0.5 hover:shadow-[0_0_0_10px_rgba(204,255,61,0.14),0_24px_50px_-12px_rgba(204,255,61,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCFF3D]"
              style={{ background: AIKYA_LIME }}
            >
              Join the waitlist
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
            </a>
            <span className={`${geistMono.className} text-[11px] uppercase tracking-[0.16em]`} style={{ color: MUTED }}>
              Invite by email · 3 days free · no card needed
            </span>
          </motion.div>

          {/* The real app, rising out of the glow */}
          <motion.div {...rise(0.35)} className="relative mt-10 w-full max-w-[880px] sm:mt-16" style={{ perspective: "1400px" }}>
            <div
              className="relative -mb-6 overflow-hidden rounded-t-[22px] border border-b-0 border-white/15 p-2 pb-0 shadow-[0_-30px_80px_-30px_rgba(204,255,61,0.35)] sm:-mb-28"
              style={{ background: "#141412", transform: "rotateX(14deg)", transformOrigin: "50% 100%" }}
            >
              <div className="mb-2 flex items-center gap-1.5 px-2 pt-1">
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
                <span className="h-2 w-2 rounded-full bg-white/15" />
              </div>
              <Image
                src="/images/products/aikya-app-hd.webp"
                alt="Aikya's Today screen: what should I post today, replies ready to post, people who replied, drafts to review"
                width={1565}
                height={703}
                sizes="(min-width: 1024px) 880px, 100vw"
                className="h-auto w-full rounded-t-[14px]"
              />
            </div>

            {/* One drafted reply, floating over the app */}
            <div
              className="absolute -right-2 -top-10 hidden w-[300px] rotate-[3deg] rounded-2xl border border-white/15 p-4 text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,1)] backdrop-blur-md sm:block lg:-right-16"
              style={{ background: "rgba(20,20,18,0.88)" }}
            >
              <p className={`${geistMono.className} text-[10px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                Reply to @sam_builds
              </p>
              <p className="mt-2 text-[13.5px] leading-snug">
                Happened to me too. I stopped coding for two weeks and messaged 20 people in my niche. Who have you shown it
                to so far?
              </p>
              <p className={`${geistMono.className} mt-3 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: AIKYA_LIME }} />
                Drafted in your voice
              </p>
            </div>
          </motion.div>
        </div>

        {/* Fade the bottom of the app into the poster */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-24" style={{ background: `linear-gradient(transparent, ${BG})` }} />
      </div>
    </section>
  );
}
