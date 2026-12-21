"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// A WhatsApp-style phone that plays Scoutly's real flow on a loop, using the
// same example conversation as scoutlynow.in: resume in, matches out, a draft,
// and nothing sent until the user replies SEND.
const INK = "#141414";
const CHAT = "#E2F2E5";
const YELLOW = "#FBE74E";
const PINK = "#FFCADC";

const matches = [
  { n: "F", name: "Fernway", fit: "Strong fit", bg: "#fff", why: "You moved a checkout flow onto a component library." },
  { n: "K", name: "Kite & Loom", fit: "Good fit", bg: YELLOW, why: "Your design-system work matches their hiring note." },
  { n: "N", name: "Northwind Labs", fit: "Stretch", bg: PINK, why: "You shipped features end to end with a small team." },
];

const script = [
  { from: "me", kind: "file" },
  { from: "bot", text: "Got it, Aarav. I'm reading your work now." },
  { from: "bot", kind: "matches" },
  { from: "me", text: "1" },
  { from: "bot", kind: "draft" },
  { from: "me", text: "SEND", strong: true },
  { from: "bot", text: "Sent from your own Gmail. I'll ask in 4 working days if they replied.", ok: true },
];

function Bubble({ m }) {
  const mine = m.from === "me";
  const base = "max-w-[86%] rounded-2xl border-2 px-3 py-2 text-[12.5px] leading-snug";
  if (m.kind === "file") {
    return (
      <div className={`${base} ml-auto flex items-center gap-2 font-bold`} style={{ borderColor: INK, background: YELLOW }}>
        <span className="flex h-7 w-6 items-center justify-center rounded border-2 bg-white text-[9px]" style={{ borderColor: INK }}>
          PDF
        </span>
        aarav_resume.pdf
      </div>
    );
  }
  if (m.kind === "matches") {
    return (
      <div className={`${base} w-[92%] max-w-none bg-white p-0`} style={{ borderColor: INK }}>
        <p className="border-b-2 px-3 py-1.5 font-bold" style={{ borderColor: INK }}>3 matches for you</p>
        {matches.map((x, i) => (
          <div key={x.name} className={`flex gap-2 px-3 py-2 ${i < 2 ? "border-b-2" : ""}`} style={{ borderColor: INK }}>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold" style={{ borderColor: INK, background: x.bg }}>
              {x.n}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5">
                <span className="font-bold">{x.name}</span>
                <span className="rounded-full border px-1.5 text-[9.5px] font-bold" style={{ borderColor: INK, background: x.bg }}>
                  {x.fit}
                </span>
              </span>
              <span className="block text-[11px] text-neutral-600">{x.why}</span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (m.kind === "draft") {
    return (
      <div className={`${base} w-[92%] max-w-none bg-white`} style={{ borderColor: INK }}>
        <p className="text-[10.5px] text-neutral-500">Draft for Priya at Fernway · email verified</p>
        <p className="mt-1">Hi Priya, I&apos;m Aarav, a frontend engineer. I rebuilt my last team&apos;s checkout flow…</p>
        <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[10.5px] font-bold">
          <span className="rounded-lg border-2 py-1 text-white" style={{ borderColor: INK, background: INK }}>SEND</span>
          <span className="rounded-lg border-2 py-1" style={{ borderColor: INK }}>EDIT</span>
          <span className="rounded-lg border-2 py-1" style={{ borderColor: INK }}>DISCARD</span>
        </div>
      </div>
    );
  }
  return (
    <div
      className={`${base} ${mine ? "ml-auto" : ""} ${m.strong ? "font-extrabold tracking-wide" : ""}`}
      style={{ borderColor: INK, background: mine ? (m.strong ? INK : "#fff") : m.ok ? "#A9E7B9" : "#fff", color: m.strong ? "#fff" : INK }}
    >
      {m.text}
    </div>
  );
}

export default function ScoutlyPhone({ className = "" }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? script.length : 1);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setCount((c) => (c >= script.length + 2 ? 1 : c + 1)), count === 1 ? 900 : 1500);
    return () => clearTimeout(t);
  }, [count, reduce]);

  const shown = script.slice(0, Math.min(count, script.length));

  return (
    <div
      className={`relative w-[290px] overflow-hidden rounded-[38px] border-[3px] bg-white shadow-[8px_8px_0_#141414] ${className}`}
      style={{ borderColor: INK }}
      aria-label="Example Scoutly chat: send a resume, get three matches, approve a draft by replying SEND"
      role="img"
    >
      <div className="flex items-center gap-2.5 border-b-[3px] px-4 pb-3 pt-4" style={{ borderColor: INK }}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full text-white" style={{ background: INK }}>
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <circle cx="16" cy="16" r="11" strokeDasharray="52 17.1" />
            <path d="M14 18 L25 7 M17.5 7 H25 V14.5" />
          </svg>
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-extrabold">Scoutly</span>
          <span className="block text-[11px] text-neutral-500">talent agent</span>
        </span>
      </div>
      <div className="flex h-[430px] flex-col justify-end gap-2 overflow-hidden p-3" style={{ background: CHAT }}>
        <AnimatePresence initial={false}>
          {shown.map((m, i) => (
            <motion.div
              key={i}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="flex"
            >
              <Bubble m={m} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
