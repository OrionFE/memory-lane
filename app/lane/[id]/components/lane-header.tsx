"use client";

import { motion } from "motion/react";
import type { MemoryLane } from "../types";

interface LaneHeaderProps {
  lane: MemoryLane;
  memoryCount: number;
}

export function LaneHeader({ lane, memoryCount }: LaneHeaderProps) {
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
          src={lane.coverImage}
          alt={lane.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/50 to-neutral-950/30" />
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl"
        >
          <p className="text-sm text-white/60">{formattedDate}</p>
          <h1 className="mt-2 font-playfair text-4xl text-white md:text-6xl">
            {lane.title}
          </h1>
          <p className="mt-3 text-lg text-white/70">{lane.description}</p>
          <p className="mt-4 text-sm text-white/50">
            {memoryCount} {memoryCount === 1 ? "memory" : "memories"}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
