"use client";

import Link from "next/link";
import { motion } from "motion/react";

interface LaneNavbarProps {
  title: string;
  onAddMemory: () => void;
}

export function LaneNavbar({ title, onAddMemory }: LaneNavbarProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed left-4 right-4 top-4 z-50 md:left-6 md:right-6"
    >
      <div
        className="mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full px-2"
        style={{
          backgroundColor: "rgba(0,0,0,0.4)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Back button */}
        <Link
          href="/home"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="hidden sm:inline">Back</span>
        </Link>

        {/* Title */}
        <span className="font-playfair text-sm text-white/80 md:text-base">
          {title}
        </span>

        {/* Add memory button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddMemory}
          className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black"
        >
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span className="hidden sm:inline">Add Memory</span>
        </motion.button>
      </div>
    </motion.header>
  );
}
