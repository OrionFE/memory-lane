"use client";

import { motion } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import type { MemoryLane } from "@/lib/supabase/types";

interface LaneHeaderProps {
  lane: MemoryLane;
  memoryCount: number;
}

export function LaneHeader({ lane, memoryCount }: LaneHeaderProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const formattedDate = new Date(lane.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="relative">
      {/* Hero image */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src={lane.cover_image}
          alt={lane.title}
          className="h-full w-full object-cover"
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-linear-to-t from-neutral-950 via-neutral-950/20 to-transparent"
              : "bg-linear-to-t from-stone-50 via-stone-50/35 to-transparent"
          }`}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl"
        >
          <p
            className={`text-sm ${
              isDark ? "text-white/60" : "text-neutral-600"
            }`}
          >
            {formattedDate}
          </p>
          <h1
            className={`mt-2 font-playfair text-4xl md:text-6xl ${
              isDark ? "text-white" : "text-neutral-900"
            }`}
          >
            {lane.title}
          </h1>
          <p
            className={`mt-3 text-lg ${
              isDark ? "text-white/70" : "text-neutral-700"
            }`}
          >
            {lane.description}
          </p>
          <p
            className={`mt-4 text-sm ${
              isDark ? "text-white/50" : "text-neutral-500"
            }`}
          >
            {memoryCount} {memoryCount === 1 ? "memory" : "memories"}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
