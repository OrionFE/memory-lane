"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

type ViewMode = "fullscreen" | "grid";

interface NavbarProps {
  viewMode: ViewMode;
  onViewModeToggle: () => void;
  onCreateNew: () => void;
}

export function Navbar({
  viewMode,
  onViewModeToggle,
  onCreateNew,
}: NavbarProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="absolute left-4 right-4 top-4 z-50 md:left-6 md:right-6"
    >
      <div
        className="mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full px-2"
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(20px)",
        }}
      >
        <span className="pl-4 font-playfair text-lg text-white">
          Memory Lane
        </span>

        <div className="flex items-center gap-2">
          <ViewModeToggle viewMode={viewMode} onToggle={onViewModeToggle} />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCreateNew}
            className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black"
          >
            New
          </motion.button>

          <Link
            href="/"
            className="px-3 py-1.5 text-sm text-white/70 transition-colors hover:text-white"
          >
            Sign Out
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

function ViewModeToggle({
  viewMode,
  onToggle,
}: {
  viewMode: ViewMode;
  onToggle: () => void;
}) {
  const isFullscreen = viewMode === "fullscreen";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      title={isFullscreen ? "Grid view" : "Fullscreen view"}
    >
      <AnimatePresence mode="wait">
        {isFullscreen ? (
          <motion.svg
            key="grid"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
            />
          </motion.svg>
        ) : (
          <motion.svg
            key="fullscreen"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
