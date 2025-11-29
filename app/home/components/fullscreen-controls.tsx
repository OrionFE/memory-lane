"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { TimelineWheel } from "@/app/components/timeline-wheel";
import type { MemoryLane } from "../types";

interface FullscreenControlsProps {
  lanes: MemoryLane[];
  activeLane: MemoryLane;
  activeIndex: number;
  hasScrolled: boolean;
  onSelect: (index: number) => void;
}

export function FullscreenControls({
  lanes,
  activeLane,
  activeIndex,
  hasScrolled,
  onSelect,
}: FullscreenControlsProps) {
  const formattedDate = new Date(activeLane.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      {/* Right side: Timeline wheel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.4 }}
        className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 md:block"
      >
        <TimelineWheel
          items={lanes}
          activeIndex={activeIndex}
          onSelect={onSelect}
        />
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex h-full flex-col justify-end p-6 pb-20 md:p-12 md:pb-24"
      >
        <LaneInfo lane={activeLane} formattedDate={formattedDate} />
      </motion.div>

      {/* Bottom navigation */}
      <BottomNavigation
        lanes={lanes}
        activeIndex={activeIndex}
        onSelect={onSelect}
      />

      {/* Scroll hint */}
      <ScrollHint hasScrolled={hasScrolled} />
    </>
  );
}

function LaneInfo({
  lane,
  formattedDate,
}: {
  lane: MemoryLane;
  formattedDate: string;
}) {
  return (
    <div className="max-w-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={lane.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm text-white/60">{formattedDate}</p>

          <h1 className="mt-2 font-playfair text-4xl text-white md:text-6xl">
            {lane.title}
          </h1>

          <p className="mt-3 text-lg text-white/70">{lane.description}</p>

          <div className="mt-6 flex items-center gap-4">
            <Link href={`/lane/${lane.id}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
              >
                View Memories
              </motion.button>
            </Link>
            <span className="text-sm text-white/50">
              {lane.memoryCount} memories
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function BottomNavigation({
  lanes,
  activeIndex,
  onSelect,
}: {
  lanes: MemoryLane[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="absolute bottom-0 left-0 right-0 z-30"
    >
      {/* Mobile timeline dots */}
      <div className="flex flex-col gap-4 p-6 md:hidden">
        <div className="flex items-center justify-center gap-2">
          {lanes.map((_, index) => (
            <button
              key={index}
              onClick={() => onSelect(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-6 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex">
        {lanes.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => onSelect(index)}
            className="h-1 flex-1"
            initial={false}
            animate={{
              backgroundColor:
                index === activeIndex
                  ? "rgba(255,255,255,0.9)"
                  : "rgba(255,255,255,0.15)",
            }}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.5)" }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function ScrollHint({ hasScrolled }: { hasScrolled: boolean }) {
  return (
    <AnimatePresence>
      {!hasScrolled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-24 left-1/2 z-20 hidden -translate-x-1/2 md:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-white/40"
          >
            <span className="text-xs">Scroll to explore</span>
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
