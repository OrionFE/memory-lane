"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import { useAuth } from "@/app/context/auth-context";
import { EditLaneModal } from "@/app/(app)/home/components/edit-lane-modal";
import { DeleteLaneModal } from "@/app/(app)/home/components/delete-lane-modal";
import type { MemoryLane } from "@/lib/supabase/types";

interface LaneNavbarProps {
  lane: MemoryLane;
  onAddMemory: () => void;
}

export function LaneNavbar({ lane, onAddMemory }: LaneNavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { canEdit, isGuest } = useAuth();
  const isDark = theme === "dark";
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleEdit = useCallback(() => {
    setShowEditModal(true);
  }, []);

  const handleDelete = useCallback(() => {
    setShowDeleteModal(true);
  }, []);

  return (
    <>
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

          {/* Title + Guest badge */}
          <div className="flex items-center gap-2">
            <span
              className={`font-playfair text-sm md:text-base ${
                isDark ? "text-white/80" : "text-neutral-700"
              }`}
            >
              {lane.title}
            </span>
            {isGuest && (
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isDark
                    ? "bg-white/10 text-white/50"
                    : "bg-neutral-100 text-neutral-500"
                }`}
              >
                View only
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {/* Theme toggle */}
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />

            {/* Edit/Delete buttons for authenticated users */}
            {canEdit && (
              <>
                {/* Edit lane button */}
                <button
                  onClick={handleEdit}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    isDark
                      ? "text-white/70 hover:bg-white/10 hover:text-white"
                      : "text-neutral-500 hover:bg-black/5 hover:text-neutral-900"
                  }`}
                  title="Edit lane"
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>

                {/* Delete lane button */}
                <button
                  onClick={handleDelete}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    isDark
                      ? "text-white/70 hover:bg-red-500/20 hover:text-red-400"
                      : "text-neutral-500 hover:bg-red-50 hover:text-red-500"
                  }`}
                  title="Delete lane"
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>

                {/* Add memory button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onAddMemory}
                  className={`ml-1 flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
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
              </>
            )}
          </div>
        </div>
      </motion.header>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && (
          <EditLaneModal lane={lane} onClose={() => setShowEditModal(false)} />
        )}
      </AnimatePresence>

      {/* Delete Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <DeleteLaneModal
            lane={lane}
            onClose={() => setShowDeleteModal(false)}
            redirectAfterDelete
          />
        )}
      </AnimatePresence>
    </>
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
