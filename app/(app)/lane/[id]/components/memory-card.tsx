"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import { useAuth } from "@/app/context/auth-context";
import { EditMemoryModal } from "./edit-memory-modal";
import { DeleteMemoryModal } from "./delete-memory-modal";
import type { Memory } from "@/lib/supabase/types";

interface MemoryCardProps {
  memory: Memory;
  index: number;
}

export function MemoryCard({ memory, index }: MemoryCardProps) {
  const { theme } = useTheme();
  const { canEdit } = useAuth();
  const isDark = theme === "dark";
  const [openImage, setOpenImage] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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

  const handleEdit = useCallback(() => {
    setShowEditModal(true);
  }, []);

  const handleDelete = useCallback(() => {
    setShowDeleteModal(true);
  }, []);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{
          duration: 0.6,
          delay: index * 0.05,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="group relative"
      >
        {/* Timeline marker */}
        <div
          className={`absolute -left-[37px] top-1 hidden h-2.5 w-2.5 rounded-full md:block ${
            isDark ? "bg-white" : "bg-neutral-900"
          }`}
        />

        {/* Header with date and actions */}
        <div className="mb-2 flex items-center justify-between gap-4">
          <p
            className={`text-sm ${
              isDark ? "text-white/40" : "text-neutral-500"
            }`}
          >
            {formattedDate} · {formattedTime}
          </p>

          {/* Action buttons - visible on hover */}
          {canEdit && (
            <div className="flex items-center gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {/* Edit button */}
              <button
                onClick={handleEdit}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isDark
                    ? "text-white/50 hover:bg-white/10 hover:text-white"
                    : "text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                }`}
                aria-label="Edit memory"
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

              {/* Delete button */}
              <button
                onClick={handleDelete}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isDark
                    ? "text-white/50 hover:bg-red-500/20 hover:text-red-400"
                    : "text-neutral-400 hover:bg-red-50 hover:text-red-500"
                }`}
                aria-label="Delete memory"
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
            </div>
          )}
        </div>

        {/* Title */}
        <h3
          className={`font-playfair text-2xl md:text-3xl ${
            isDark ? "text-white" : "text-neutral-900"
          }`}
        >
          {memory.title}
        </h3>

        {/* Description */}
        <p
          className={`mt-3 text-base leading-relaxed md:text-lg ${
            isDark ? "text-white/60" : "text-neutral-600"
          }`}
        >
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
                className="h-full w-full cursor-zoom-in object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </button>
          ))}
        </div>

        {/* Image lightbox */}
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

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && (
          <EditMemoryModal
            memory={memory}
            onClose={() => setShowEditModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Delete Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <DeleteMemoryModal
            memory={memory}
            onClose={() => setShowDeleteModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
