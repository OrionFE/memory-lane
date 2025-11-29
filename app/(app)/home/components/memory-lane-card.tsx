"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { MemoryLane } from "../types";

interface MemoryLaneCardProps {
  lane: MemoryLane;
  index: number;
}

export function MemoryLaneCard({ lane, index }: MemoryLaneCardProps) {
  const formattedDate = new Date(lane.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.1 + index * 0.05,
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <Link
        href={`/lane/${lane.id}`}
        className="group relative block overflow-hidden rounded-2xl"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3 }}
        >
          <div className="aspect-4/5 overflow-hidden">
            <motion.img
              src={lane.coverImage}
              alt={lane.title}
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>

          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-xs text-white/50">{formattedDate}</p>
            <h3 className="mt-1 font-playfair text-xl text-white">
              {lane.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-white/60">
              {lane.description}
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-white/40">
                {lane.memoryCount} memories
              </span>
            </div>
          </div>

          <motion.div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/0 transition-all duration-300 group-hover:ring-white/20" />
        </motion.div>
      </Link>
    </motion.div>
  );
}
