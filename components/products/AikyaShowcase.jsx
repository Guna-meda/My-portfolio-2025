"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AikyaLogo, { AIKYA_LIME } from "./AikyaLogo";
import { geist, geistMono, instrumentSerif } from "@/lib/fonts";
import { AIKYA_URL, AIKYA_WAITLIST_URL } from "@/lib/content";

// Aikya in its own "Night Signal" look: near-black, warm ink, lime kept for
// the logo and the one main action. It stays dark in both site themes.
const BG = "#0F0F0D";
const TILE = "#161614";
const INK = "#ECEAE3";
const MUTED = "#9B9A93";

const platforms = [
  { name: "X", state: "live now" },
  { name: "Instagram", state: "coming" },
  { name: "YouTube", state: "coming" },
  { name: "LinkedIn", state: "coming" },
];

const features = [
  { title: "Your voice, measured", body: "Drafts are scored against your own posts, not a style guide." },
  { title: "No made-up facts", body: "Only numbers and stories you gave it." },
  { title: "Outliers, not trends", body: "Posts that did 5x their author's normal, broken into hooks." },
  { title: "Works in Claude too", body: "Its MCP server answers \u201cwhat should I post today?\u201d in Claude, ChatGPT or Cursor." },
];

const shots = [
  {
    src: "/images/products/aikya-ai-check.webp",
    w: 1081,
    h: 429,
    label: "01 · Free AI check",
    caption: "Marks the habits that make people scroll past. Every draft passes it.",
    span: "md:col-span-2",
  },
  {
    src: "/images/products/aikya-app.webp",
    w: 608,
    h: 273,
    label: "Inside the app",
    caption: "One list of what's waiting, one button to write.",
    span: "",
  },
  {
    src: "/images/products/aikya-reply-game.webp",
    w: 1161,
    h: 446,
    label: "02 · The reply game",
    caption: "Pick the reply you'd post. It teaches what lands.",
    span: "md:col-span-2",
  },
];

function Rise({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AikyaShowcase() {
  return (
    <section aria-labelledby="aikya-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div
        className={`${geist.className} relative overflow-hidden rounded-[28px] border border-white/10 px-5 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14`}
        style={{ background: BG, color: INK }}
      >
        {/* Background: faint dot grid and a big slow orbit ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(236,234,227,0.09) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse at 70% 0%, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 70% 0%, black 30%, transparent 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="aikya-orbit-ring pointer-events-none absolute -right-40 -top-48 h-[520px] w-[900px] rounded-[50%] border border-white/[0.07]"
        />

        {/* Top bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <span className={`${geistMono.className} text-[11px] uppercase tracking-[0.18em]`} style={{ color: MUTED }}>
            01 · Founder · building now
          </span>
          <span
            className={`${geistMono.className} inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em]`}
            style={{ color: MUTED, background: TILE }}
          >
            <span className="relative flex h-2 w-2">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full" style={{ background: AIKYA_LIME }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: AIKYA_LIME }} />
            </span>
            Invite-only beta · X first
          </span>
        </div>

        {/* Hero */}
        <div className="relative mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Rise className="lg:col-span-6">
            <h2 id="aikya-heading" className="sr-only">Aikya</h2>
            <AikyaLogo className="h-14 w-auto sm:h-16" />
            <p className="mt-8 text-[2.6rem] leading-[1.02] font-medium tracking-[-0.03em] sm:text-6xl">
              One studio.
              <br />
              Every platform.
              <br />
              Every <span className={`${instrumentSerif.className} font-normal tracking-normal`}>format.</span>
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed sm:text-lg" style={{ color: MUTED }}>
              An AI-native creator studio I&apos;m building. It reads your posts, learns how you write, finds what&apos;s
              working in your niche, and hands you posts and replies that sound{" "}
              <span className={`${instrumentSerif.className} text-xl`} style={{ color: INK }}>like you,</span> not
              like a bot.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={AIKYA_WAITLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 text-[15px] font-semibold text-[#0F0F0D] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-10px_rgba(204,255,61,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCFF3D]"
                style={{ background: AIKYA_LIME }}
              >
                Join the waitlist
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={AIKYA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${geistMono.className} inline-flex min-h-[48px] items-center rounded-xl border border-white/15 px-5 text-sm transition hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
                style={{ color: INK }}
              >
                tryaikya.com ↗
              </a>
            </div>

            {/* Platforms */}
            <ul className={`${geistMono.className} mt-8 flex flex-wrap gap-2 text-xs`} aria-label="Platforms">
              {platforms.map((p) => (
                <li
                  key={p.name}
                  className="rounded-full border px-3 py-1.5"
                  style={{
                    borderColor: p.state === "live now" ? "rgba(236,234,227,0.45)" : "rgba(236,234,227,0.12)",
                    color: p.state === "live now" ? INK : MUTED,
                  }}
                >
                  {p.name} <span style={{ color: MUTED }}>· {p.state}</span>
                </li>
              ))}
            </ul>
          </Rise>

          {/* Browser frame with the real landing page */}
          <Rise delay={0.12} className="lg:col-span-6 lg:pt-6">
            <a
              href={AIKYA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-white/10 p-1.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] transition duration-500 hover:-rotate-[0.4deg] hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
              style={{ background: TILE }}
              aria-label="Open tryaikya.com"
            >
              <div className={`${geistMono.className} flex items-center gap-2 px-3 py-2 text-[11px]`} style={{ color: MUTED }}>
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.06] px-3 py-1">tryaikya.com</span>
              </div>
              <div className="overflow-hidden rounded-xl">
                <Image
                  src="/images/products/aikya-hero.webp"
                  alt="Aikya's landing page: Posts and replies that sound like you, not like a bot."
                  width={1400}
                  height={629}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </a>

            <ul className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {features.map((f) => (
                <li key={f.title} className="p-4" style={{ background: BG }}>
                  <p className="text-sm font-semibold">{f.title}</p>
                  <p className="mt-1 text-[13px] leading-snug" style={{ color: MUTED }}>
                    {f.body}
                  </p>
                </li>
              ))}
            </ul>
          </Rise>
        </div>

        {/* Bento of real screenshots */}
        <div className="relative mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {shots.map((s, i) => (
            <Rise key={s.src} delay={0.05 * i} className={s.span}>
              <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10" style={{ background: TILE }}>
                <div className="flex flex-1 items-center justify-center overflow-hidden p-3">
                  <Image
                    src={s.src}
                    alt={`${s.label}: ${s.caption}`}
                    width={s.w}
                    height={s.h}
                    sizes="(min-width: 768px) 66vw, 100vw"
                    className="h-auto w-full rounded-lg"
                  />
                </div>
                <figcaption className="border-t border-white/10 px-4 py-3">
                  <span className={`${geistMono.className} text-[11px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                    {s.label}
                  </span>
                  <p className="mt-1 text-sm">{s.caption}</p>
                </figcaption>
              </figure>
            </Rise>
          ))}
          <Rise delay={0.15}>
            <a
              href={AIKYA_WAITLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[220px] flex-col justify-between rounded-2xl border border-white/10 p-6 transition hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{ background: TILE }}
            >
              <span className={`${geistMono.className} text-[11px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
                Waitlist
              </span>
              <span className="text-3xl font-medium leading-tight tracking-[-0.02em]">
                Tonight, write <span className={`${instrumentSerif.className} font-normal`}>nothing.</span>
              </span>
              <span className="text-sm" style={{ color: MUTED }}>
                Letting people in a few at a time.{" "}
                <span className="whitespace-nowrap underline decoration-white/30 underline-offset-4 transition group-hover:decoration-white" style={{ color: INK }}>
                  Get on the list →
                </span>
              </span>
            </a>
          </Rise>
        </div>

        {/* Stack */}
        <p className={`${geistMono.className} relative mt-8 text-[11px] uppercase tracking-[0.14em]`} style={{ color: MUTED }}>
          Next.js · TypeScript · Node · Postgres · MCP server · OpenAI · Vercel + Render
        </p>
      </div>
    </section>
  );
}
