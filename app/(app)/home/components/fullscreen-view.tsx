"use client";

import { motion, AnimatePresence } from "motion/react";
import type { MemoryLane } from "../types";

interface FullscreenViewProps {
  lane: MemoryLane;
  imageLoaded: boolean;
  imageRef: React.RefObject<HTMLImageElement | null>;
  onImageLoad: () => void;
}

export function FullscreenView({
  lane,
  imageLoaded,
  imageRef,
  onImageLoad,
}: FullscreenViewProps) {
  return (
    <motion.div
      key="fullscreen-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={lane.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <img
            ref={imageRef}
            src={lane.cover_image}
            alt={lane.title}
            className={`h-full w-full object-cover transition-opacity duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={onImageLoad}
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-black/30" />
      <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-black/40" />
    </motion.div>
  );
}
