"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";

interface LaneNavbarProps {
  title: string;
  onAddMemory: () => void;
}

export function LaneNavbar({ title, onAddMemory }: LaneNavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed left-4 right-4 top-4 z-50 md:left-6 md:right-6"
    >
      <div
        className={`mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full px-2 backdrop-blur-xl ${
          isDark ? "bg-black/40" : "bg-white/80"
        }`}
      >
        {/* Back button */}
        <Link
          href="/home"
          className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors ${
            isDark
              ? "text-white/70 hover:bg-white/10 hover:text-white"
              : "text-neutral-500 hover:bg-black/5 hover:text-neutral-900"
          }`}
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
        <span
          className={`font-playfair text-sm md:text-base ${
            isDark ? "text-white/80" : "text-neutral-700"
          }`}
        >
          {title}
        </span>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

          {/* Add memory button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAddMemory}
            className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
              isDark ? "bg-white text-black" : "bg-neutral-900 text-white"
            }`}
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
      </div>
    </motion.header>
  );
}

function ThemeToggle({
  isDark,
  onToggle,
}: {
  isDark: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
        isDark
          ? "text-white/70 hover:bg-white/10 hover:text-white"
          : "text-neutral-500 hover:bg-black/5 hover:text-neutral-900"
      }`}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.svg
            key="sun"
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
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </motion.svg>
        ) : (
          <motion.svg
            key="moon"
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
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
