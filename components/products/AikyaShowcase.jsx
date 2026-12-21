"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useAnimationFrame, useReducedMotion } from "framer-motion";
import { FaXTwitter, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa6";
import AikyaLogo, { AIKYA_LIME } from "./AikyaLogo";
import { geist, geistMono, instrumentSerif } from "@/lib/fonts";
import { AIKYA_URL, AIKYA_WAITLIST_URL } from "@/lib/content";

// Aikya as a poster: "one studio, every platform" drawn literally. The studio
// sits at the centre and the platforms travel round it on a tilted orbit.
// Night Signal palette: near-black, warm ink, lime only on the spark and the
// one main action. The panel stays dark in both site themes.
const BG = "#0B0B0A";
const TILE = "#161614";
const CARD = "#121210";
const INK = "#ECEAE3";
const MUTED = "#8E8D86";

// App-icon mark from creator-studio's logo-art.ts (64-unit grid).
const MARK_A = "M18 33A11.5 11.5 0 1 0 41 33A11.5 11.5 0 1 0 18 33ZM41 18.05L41 47.95";
const MARK_ORBIT_BACK = "M7.82 42.37A25 8.5 -22 0 1 11.82 34.53M47.23 20.77A25 8.5 -22 0 1 54.18 23.63";
const MARK_ORBIT_FRONT = "M54.18 23.63A25 8.5 -22 0 1 7.82 42.37";
const MARK_SPARK =
  "M0 -6.2L0.17 -4.88L0.46 -3.72L0.86 -2.71L1.38 -1.86L2.01 -1.16L2.76 -0.62L3.62 -0.23L4.6 0L3.62 0.23L2.76 0.62L2.01 1.16L1.38 1.86L0.86 2.71L0.46 3.72L0.17 4.88L0 6.2L-0.17 4.88L-0.46 3.72L-0.86 2.71L-1.38 1.86L-2.01 1.16L-2.76 0.62L-3.62 0.23L-4.6 0L-3.62 -0.23L-2.76 -0.62L-2.01 -1.16L-1.38 -1.86L-0.86 -2.71L-0.46 -3.72L-0.17 -4.88Z";

const planets = [
  { name: "X", Icon: FaXTwitter, live: true },
  { name: "Instagram", Icon: FaInstagram },
  { name: "YouTube", Icon: FaYoutube },
  { name: "LinkedIn", Icon: FaLinkedinIn },
];

// Orbit geometry, in % of the stage (the SVG below uses the same numbers).
const RX = 44;
const RY = 15;
const TILT = (-12 * Math.PI) / 180;

function orbitPoint(angle) {
  const x = RX * Math.cos(angle);
  const y = RY * Math.sin(angle);
  return {
    left: 50 + x * Math.cos(TILT) - y * Math.sin(TILT),
    top: 50 + x * Math.sin(TILT) + y * Math.cos(TILT),
    depth: Math.sin(angle), // > 0: in front of the core
  };
}

function styleFor(angle) {
  const p = orbitPoint(angle);
  const near = (p.depth + 1) / 2;
  return {
    left: `${p.left}%`,
    top: `${p.top}%`,
    transform: `translate(-50%, -50%) scale(${0.78 + 0.22 * near})`,
    zIndex: p.depth > 0 ? 30 : 5,
    opacity: 0.5 + 0.5 * near,
  };
}

function Planets() {
  const reduce = useReducedMotion();
  const refs = useRef([]);
  const angleAt = (i, time) => (i / planets.length) * Math.PI * 2 + 0.7 + time / 8000;

  useAnimationFrame((time) => {
    if (reduce) return;
    refs.current.forEach((el, i) => {
      if (el) Object.assign(el.style, styleFor(angleAt(i, time)));
    });
  });

  return planets.map((p, i) => (
    <div
      key={p.name}
      ref={(el) => {
        refs.current[i] = el;
      }}
      className="absolute flex flex-col items-center gap-1.5"
      style={styleFor(angleAt(i, 0))}
    >
      <span
        className="flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[0_12px_30px_-12px_rgba(0,0,0,0.9)] sm:h-14 sm:w-14"
        style={{
          background: p.live ? INK : TILE,
          color: p.live ? BG : MUTED,
          borderColor: p.live ? INK : "rgba(236,234,227,0.14)",
        }}
      >
        <p.Icon className="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
      <span
        className={`${geistMono.className} hidden whitespace-nowrap text-[10px] uppercase tracking-[0.14em] sm:inline`}
        style={{ color: p.live ? INK : MUTED }}
      >
        {p.name} · {p.live ? "live" : "soon"}
      </span>
    </div>
  ));
}

function Float({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="aikya-bob" style={{ animationDelay: `${-delay * 6}s` }}>
        {children}
      </div>
    </motion.div>
  );
}

const caseFile = [
  ["Role", "Founder. Designed and built it end to end"],
  ["Status", "Invite-only beta, X first"],
  ["Inside", "Voice model from your own posts · AI-habit check · outlier finder · MCP server"],
  ["Stack", "Next.js · TypeScript · Node · Postgres · OpenAI"],
];

const cardShadow = "shadow-[0_24px_50px_-20px_rgba(0,0,0,1)]";

export default function AikyaShowcase() {
  return (
    <section aria-labelledby="aikya-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div
        className={`${geist.className} relative overflow-hidden rounded-[28px] border border-white/10`}
        style={{ background: BG, color: INK }}
      >
        {/* A faint field of stars behind the orbit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(236,234,227,0.55) 1px, transparent 1.2px), radial-gradient(rgba(236,234,227,0.3) 1px, transparent 1.2px)",
            backgroundSize: "140px 140px, 67px 67px",
            backgroundPosition: "0 0, 30px 40px",
            maskImage: "radial-gradient(ellipse at 72% 50%, black 5%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(ellipse at 72% 50%, black 5%, transparent 60%)",
            opacity: 0.4,
          }}
        />

        <div className="relative grid lg:grid-cols-12">
          {/* ── Left: the case file ───────────────────────────── */}
          <div className="relative z-10 flex flex-col px-6 pt-8 pb-4 sm:px-10 sm:pt-10 lg:col-span-5 lg:pb-10">
            <span className={`${geistMono.className} text-[11px] uppercase tracking-[0.18em]`} style={{ color: MUTED }}>
              01 · Founder project
            </span>

            <h2 id="aikya-heading" className="sr-only">Aikya</h2>
            <AikyaLogo className="mt-8 h-12 w-auto self-start sm:h-14" />

            <p className="mt-8 text-[2.35rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-5xl">
              One studio.
              <br />
              Every platform.
              <br />
              Every <span className={`${instrumentSerif.className} font-normal tracking-normal`}>format.</span>
            </p>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed" style={{ color: MUTED }}>
              An AI-native creator studio. It learns how you write from your own posts and drafts posts and replies
              that sound <span className={`${instrumentSerif.className} text-lg`} style={{ color: INK }}>like you,</span>{" "}
              not like a bot.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <a
                href={AIKYA_WAITLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-[15px] font-semibold text-[#0B0B0A] transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-10px_rgba(204,255,61,0.65)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCFF3D]"
                style={{ background: AIKYA_LIME }}
              >
                Join the waitlist <span aria-hidden="true">→</span>
              </a>
              <a
                href={AIKYA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${geistMono.className} inline-flex min-h-[48px] items-center rounded-xl px-4 text-sm underline decoration-white/25 underline-offset-[6px] transition hover:decoration-white focus-visible:outline-2 focus-visible:outline-white`}
                style={{ color: INK }}
              >
                tryaikya.com ↗
              </a>
            </div>
            <p className={`${geistMono.className} mt-3 text-[11px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
              Invite by email · 3 days free · no card needed
            </p>

            <dl className={`${geistMono.className} mt-10 border-t border-white/10 text-[12px]`}>
              {caseFile.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[5rem_1fr] gap-3 border-b border-white/10 py-2.5">
                  <dt className="uppercase tracking-[0.14em]" style={{ color: MUTED }}>
                    {k}
                  </dt>
                  <dd className="leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Right: the orbit ──────────────────────────────── */}
          <div className="relative h-[360px] sm:h-[540px] lg:col-span-7 lg:h-auto lg:min-h-[660px]" aria-hidden="true">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <ellipse cx="50" cy="50" rx={RX} ry={RY} transform="rotate(-12 50 50)" fill="none" stroke="rgba(236,234,227,0.2)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <ellipse cx="50" cy="50" rx="28" ry="9" transform="rotate(-12 50 50)" fill="none" stroke="rgba(236,234,227,0.1)" strokeWidth="1" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
            </svg>

            {/* Core: the app icon */}
            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <div
                className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(204,255,61,0.14), transparent 62%)" }}
              />
              <div
                className="relative flex h-28 w-28 items-center justify-center rounded-[30px] border border-white/15 shadow-[0_30px_60px_-20px_rgba(0,0,0,1)] sm:h-32 sm:w-32"
                style={{ background: TILE }}
              >
                <svg viewBox="0 0 64 64" className="h-20 w-20 sm:h-24 sm:w-24">
                  <path d={MARK_ORBIT_BACK} fill="none" stroke={INK} strokeWidth="1.4" />
                  <path d={MARK_A} fill="none" stroke={INK} strokeWidth="5" />
                  <path d={MARK_ORBIT_FRONT} fill="none" stroke={INK} strokeWidth="1.4" />
                  <path d={MARK_SPARK} transform="translate(48.44 20.83)" fill={AIKYA_LIME} />
                </svg>
              </div>
            </div>

            <Planets />

            {/* A drafted reply, from Aikya's own reply game */}
            <Float className="left-[4%] top-[5%] z-40 hidden w-[290px] sm:block" delay={0.1}>
              <div className={`rounded-2xl border border-white/12 p-4 ${cardShadow}`} style={{ background: CARD }}>
                <p className={`${geistMono.className} text-[10px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                  @sam_builds
                </p>
                <p className="mt-1.5 text-[13px] leading-snug" style={{ color: MUTED }}>
                  Spent 6 months building. 0 users. What am I doing wrong?
                </p>
                <div className="mt-3 rounded-xl border border-white/10 p-3" style={{ background: TILE }}>
                  <p className={`${geistMono.className} flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em]`}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: AIKYA_LIME }} />
                    Draft reply
                  </p>
                  <p className="mt-1.5 text-[13px] leading-snug">
                    Happened to me too. I stopped coding for two weeks and messaged 20 people in my niche. Who have you
                    shown it to so far?
                  </p>
                </div>
              </div>
            </Float>

            {/* The AI-habit check */}
            <Float className="right-[4%] top-[9%] z-40 hidden w-[250px] sm:block" delay={0.25}>
              <div className={`rounded-2xl border border-white/12 p-4 ${cardShadow}`} style={{ background: CARD }}>
                <p className={`${geistMono.className} text-[10px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                  AI-habit check
                </p>
                <p className="mt-2 text-[13px] leading-relaxed">
                  <s className="decoration-white/60" style={{ color: MUTED }}>Here&apos;s the thing —</s> AI tools are a{" "}
                  <s className="decoration-white/60" style={{ color: MUTED }}>game-changer</s> for creators.{" "}
                  <s className="decoration-white/60" style={{ color: MUTED }}>Let&apos;s dive in.</s>
                </p>
                <p className={`${geistMono.className} mt-2 text-[10px]`} style={{ color: MUTED }}>
                  4 AI habits found
                </p>
              </div>
            </Float>

            {/* A real app screen */}
            <Float className="bottom-[3%] right-[4%] z-40 w-[180px] sm:w-[300px]" delay={0.4}>
              <figure className={`overflow-hidden rounded-2xl border border-white/12 p-1.5 ${cardShadow}`} style={{ background: CARD }}>
                <Image
                  src="/images/products/aikya-app.webp"
                  alt=""
                  width={608}
                  height={273}
                  sizes="300px"
                  className="h-auto w-full rounded-xl"
                />
                <figcaption className={`${geistMono.className} px-2 pb-1 pt-2 text-[10px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                  The app · Today
                </figcaption>
              </figure>
            </Float>
          </div>
        </div>
      </div>
    </section>
  );
}
