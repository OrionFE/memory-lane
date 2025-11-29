"use client";

import { use, useState, useCallback } from "react";
import { notFound } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import { useAuth } from "@/app/context/auth-context";
import { useLane, useMemories } from "@/lib/query/hooks";
import { LaneNavbar } from "./components/lane-navbar";
import { LaneHeader } from "./components/lane-header";
import { Timeline } from "./components/timeline";
import { MemoryCard } from "./components/memory-card";
import { AddMemoryModal } from "./components/add-memory-modal";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LanePage({ params }: PageProps) {
  const { id } = use(params);
  const { theme } = useTheme();
  const { canEdit } = useAuth();
  const isDark = theme === "dark";
  const [showAddModal, setShowAddModal] = useState(false);

  const { data: lane, isLoading: isLoadingLane } = useLane(id);
  const { data: memories = [], isLoading: isLoadingMemories } = useMemories(id);

  const handleAddMemory = useCallback(() => {
    setShowAddModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowAddModal(false);
  }, []);

  // Loading state
  if (isLoadingLane || isLoadingMemories) {
    return (
      <div
        className={`flex min-h-screen items-center justify-center ${
          isDark ? "bg-neutral-950" : "bg-stone-50"
        }`}
      >
        <div className="text-center">
          <div
            className={`h-8 w-8 animate-spin rounded-full border-2 border-t-transparent ${
              isDark ? "border-white/30" : "border-black/30"
            }`}
          />
          <p
            className={`mt-4 text-sm ${
              isDark ? "text-white/50" : "text-neutral-500"
            }`}
          >
            Loading memories...
          </p>
        </div>
      </div>
    );
  }

  // Not found
  if (!lane) {
    notFound();
  }

  return (
    <div
      className={`min-h-screen ${isDark ? "bg-neutral-950" : "bg-stone-50"}`}
    >
      {/* Fixed navbar */}
      <LaneNavbar lane={lane} onAddMemory={handleAddMemory} />

      {/* Hero header */}
      <LaneHeader lane={lane} memoryCount={memories.length} />

      {/* Timeline with memories */}
      <Timeline>
        {memories.length === 0 ? (
          <div className="py-20 text-center">
            <div
              className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${
                isDark ? "bg-white/5" : "bg-neutral-100"
              }`}
            >
              <svg
                className={`h-8 w-8 ${
                  isDark ? "text-white/30" : "text-neutral-400"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p
              className={`text-lg ${
                isDark ? "text-white/50" : "text-neutral-500"
              }`}
            >
              No memories yet
            </p>
            <p
              className={`mt-2 text-sm ${
                isDark ? "text-white/30" : "text-neutral-400"
              }`}
            >
              {canEdit
                ? "Add your first memory to get started"
                : "No memories have been added to this lane"}
            </p>
            {canEdit && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddMemory}
                className={`mt-6 rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90 ${
                  isDark ? "bg-white text-black" : "bg-black text-white"
                }`}
              >
                Add First Memory
              </motion.button>
            )}
          </div>
        ) : (
          memories.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))
        )}
      </Timeline>

      {/* Add memory modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddMemoryModal laneId={id} onClose={handleCloseModal} />
        )}
      </AnimatePresence>
    </div>
  );
}
