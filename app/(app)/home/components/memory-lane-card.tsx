"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "@/app/context/auth-context";
import { EditLaneModal } from "./edit-lane-modal";
import { DeleteLaneModal } from "./delete-lane-modal";
import type { MemoryLane } from "../types";

interface MemoryLaneCardProps {
  lane: MemoryLane;
  index: number;
}

export function MemoryLaneCard({ lane, index }: MemoryLaneCardProps) {
  const { canEdit } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const formattedDate = new Date(lane.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleEdit = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowEditModal(true);
  }, []);

  const handleDelete = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDeleteModal(true);
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1 + index * 0.05,
          duration: 0.5,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      >
        <Link
          href={`/lane/${lane.id}`}
          className="group relative block overflow-hidden rounded-2xl"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
          >
            <div className="aspect-4/5 overflow-hidden">
              <motion.img
                src={lane.cover_image}
                alt={lane.title}
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              />
            </div>

            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent" />

            {/* Action buttons - top right */}
            {canEdit && (
              <div className="absolute right-3 top-3 flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {/* Edit button */}
                <button
                  onClick={handleEdit}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/60 hover:text-white"
                  aria-label="Edit memory lane"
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
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/40 text-white/80 backdrop-blur-sm transition-colors hover:bg-red-500/80 hover:text-white"
                  aria-label="Delete memory lane"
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

            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-xs text-white/50">{formattedDate}</p>
              <h3 className="mt-1 font-playfair text-xl text-white">
                {lane.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-white/60">
                {lane.description}
              </p>
            </div>

            <motion.div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/0 transition-all duration-300 group-hover:ring-white/20" />
          </motion.div>
        </Link>
      </motion.div>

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
          />
        )}
      </AnimatePresence>
    </>
  );
}
