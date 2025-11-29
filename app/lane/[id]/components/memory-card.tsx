"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Memory } from "../types";

interface MemoryCardProps {
  memory: Memory;
  index: number;
}

export function MemoryCard({ memory, index }: MemoryCardProps) {
  const [openImage, setOpenImage] = useState<string | null>(null);

  const imageCount = memory.images.length;

  const gridClass =
    imageCount === 1
      ? "grid-cols-1"
      : imageCount === 2
      ? "grid-cols-2"
      : "grid-cols-2 sm:grid-cols-3";

  const aspectClass =
    imageCount === 1
      ? "aspect-[16/10]"
      : imageCount === 2
      ? "aspect-[4/3]"
      : "aspect-square";

  const formattedDate = new Date(memory.timestamp).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const formattedTime = new Date(memory.timestamp).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="relative"
    >
      {/* Timeline marker */}
      <div className="absolute -left-[37px] top-1 hidden h-2.5 w-2.5 rounded-full bg-white md:block" />

      {/* Date */}
      <p className="mb-2 text-sm text-white/40">
        {formattedDate} · {formattedTime}
      </p>

      {/* Title */}
      <h3 className="font-playfair text-2xl text-white md:text-3xl">
        {memory.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-base leading-relaxed text-white/60 md:text-lg">
        {memory.description}
      </p>

      {/* Images */}
      <div className={`mt-6 grid gap-3 ${gridClass}`}>
        {memory.images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpenImage(src)}
            className={`overflow-hidden rounded-2xl ${aspectClass}`}
          >
            <motion.img
              src={src}
              alt=""
              className="h-full w-full object-cover cursor-zoom-in"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </button>
        ))}
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {openImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setOpenImage(null)}
          >
            <img
              src={openImage}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={() => setOpenImage(null)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
