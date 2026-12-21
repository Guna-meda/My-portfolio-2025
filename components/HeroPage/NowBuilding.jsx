"use client";

import { motion } from "framer-motion";
import AikyaShowcase from "@/components/products/AikyaShowcase";
import ScoutlyShowcase from "@/components/products/ScoutlyShowcase";
import { AIKYA_WAITLIST_URL, SCOUTLY_URL } from "@/lib/content";

// What joining early gets you, taken from each product's own site.
const earlyAccess = [
  {
    name: "Aikya",
    dot: "#CCFF3D",
    text: "Join the waitlist and you get an invite by email, then 3 days free with no card needed.",
    cta: "Join the waitlist",
    href: AIKYA_WAITLIST_URL,
  },
  {
    name: "Scoutly",
    dot: "#FBE74E",
    text: "Open now, no waitlist. Send your resume on WhatsApp and see startups that fit you. Nothing is sent until you say SEND.",
    cta: "Try Scoutly",
    href: SCOUTLY_URL,
  },
];

/** Home-page block for the two products Guna is building: Aikya first, then Scoutly. */
export default function NowBuilding() {
  return (
    <div id="building" className="pt-10 sm:pt-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100">
          What I&apos;m building
        </h2>
        <p className="mt-2 text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-200">Get early access</p>

        <div className="mx-auto mt-6 grid max-w-4xl gap-3 text-left sm:grid-cols-2">
          {earlyAccess.map((e) => (
            <a
              key={e.name}
              href={e.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white/60 p-4 transition hover:border-gray-400 dark:border-gray-700 dark:bg-gray-900/60 dark:hover:border-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-gray-100">
                <span className="h-2.5 w-2.5 rounded-full ring-1 ring-black/20" style={{ background: e.dot }} />
                {e.name}
              </span>
              <span className="text-sm leading-snug text-gray-600 dark:text-gray-300">{e.text}</span>
              <span className="text-sm font-semibold text-gray-900 transition group-hover:translate-x-0.5 dark:text-gray-100">
                {e.cta} →
              </span>
            </a>
          ))}
        </div>
      </motion.div>
      <AikyaShowcase />
      <ScoutlyShowcase />
    </div>
  );
}
