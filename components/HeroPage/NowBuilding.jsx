"use client";

import { motion } from "framer-motion";
import AikyaShowcase from "@/components/products/AikyaShowcase";
import ScoutlyShowcase from "@/components/products/ScoutlyShowcase";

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
        <p className="mt-2 text-sm sm:text-base text-gray-500 dark:text-gray-400">
          Two products, both live on their own domains
        </p>
      </motion.div>
      <AikyaShowcase />
      <ScoutlyShowcase />
    </div>
  );
}
