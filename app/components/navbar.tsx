"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import { useAuth } from "@/app/context/auth-context";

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
  const { theme, toggleTheme } = useTheme();
  const { canEdit, user, isGuest, logout } = useAuth();
  const isDark = theme === "dark";
  const isGrid = viewMode === "grid";

  const textColor = isGrid && !isDark ? "text-neutral-900" : "text-white";
  const textMuted = isGrid && !isDark ? "text-neutral-500" : "text-white/70";
  const hoverBg = isGrid && !isDark ? "hover:bg-black/5" : "hover:bg-white/10";
  const navBg = isGrid && !isDark ? "bg-white/85" : "bg-white/10";

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="absolute left-4 right-4 top-4 z-50 md:left-6 md:right-6"
    >
      <div
        className={`mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full px-2 backdrop-blur-xl ${navBg}`}
      >
        <div className="flex items-center gap-3">
          <span className={`pl-4 font-playfair text-lg ${textColor}`}>
            Memory Lane.
          </span>
          {isGuest && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isGrid && !isDark
                  ? "bg-neutral-100 text-neutral-500"
                  : "bg-white/10 text-white/50"
              }`}
            >
              Guest
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isGrid && (
            <ThemeToggle
              isDark={isDark}
              onToggle={toggleTheme}
              isGrid={isGrid}
            />
          )}

          <ViewModeToggle
            viewMode={viewMode}
            onToggle={onViewModeToggle}
            textMuted={textMuted}
            hoverBg={hoverBg}
          />

          {canEdit && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onCreateNew}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                isGrid && !isDark
                  ? "bg-neutral-900 text-white"
                  : "bg-white text-black"
              }`}
            >
              New
            </motion.button>
          )}

          <Link
            href="/"
            onClick={logout}
            className={`px-3 py-1.5 text-sm transition-colors ${textMuted} ${
              isGrid && !isDark ? "hover:text-neutral-900" : "hover:text-white"
            }`}
          >
            {user ? "Sign Out" : "Login"}
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

function ThemeToggle({
  isDark,
  onToggle,
  isGrid,
}: {
  isDark: boolean;
  onToggle: () => void;
  isGrid: boolean;
}) {
  const textMuted = isGrid && !isDark ? "text-neutral-500" : "text-white/70";
  const hoverBg = isGrid && !isDark ? "hover:bg-black/5" : "hover:bg-white/10";
  const hoverText =
    isGrid && !isDark ? "hover:text-neutral-900" : "hover:text-white";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${textMuted} ${hoverBg} ${hoverText}`}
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

function ViewModeToggle({
  viewMode,
  onToggle,
  textMuted,
  hoverBg,
}: {
  viewMode: ViewMode;
  onToggle: () => void;
  textMuted: string;
  hoverBg: string;
}) {
  const isFullscreen = viewMode === "fullscreen";

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${textMuted} ${hoverBg}`}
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
