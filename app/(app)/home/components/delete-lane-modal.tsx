"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useDeleteLane } from "@/lib/query/hooks";
import { useTheme } from "@/app/context/theme-context";
import type { MemoryLane } from "@/lib/supabase/types";

interface DeleteLaneModalProps {
  lane: MemoryLane;
  onClose: () => void;
  onSuccess?: () => void;
  redirectAfterDelete?: boolean;
}

export function DeleteLaneModal({
  lane,
  onClose,
  onSuccess,
  redirectAfterDelete = false,
}: DeleteLaneModalProps) {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const deleteLane = useDeleteLane();
  const [error, setError] = useState("");

  const handleDelete = useCallback(async () => {
    setError("");

    try {
      await deleteLane.mutateAsync(lane.id);

      onSuccess?.();
      onClose();

      if (redirectAfterDelete) {
        router.push("/home");
      }
    } catch (err) {
      console.error("Failed to delete memory lane:", err);
      setError("Failed to delete memory lane. Please try again.");
    }
  }, [lane.id, deleteLane, onSuccess, onClose, redirectAfterDelete, router]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className={`w-full max-w-md overflow-hidden rounded-2xl shadow-2xl ${
          isDark ? "bg-neutral-900" : "bg-white"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Content */}
        <div className="p-6 text-center">
          {/* Warning Icon */}
          <div
            className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${
              isDark ? "bg-red-500/10" : "bg-red-50"
            }`}
          >
            <svg
              className="h-7 w-7 text-red-500"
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
          </div>

          <h2
            className={`font-playfair text-xl ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Delete Memory Lane
          </h2>

          <p
            className={`mt-2 text-sm ${
              isDark ? "text-white/60" : "text-gray-600"
            }`}
          >
            Are you sure you want to delete &quot;{lane.title}&quot;? All
            memories in this lane will be permanently deleted. This action
            cannot be undone.
          </p>

          {error && (
            <p className="mt-4 text-sm text-red-500" role="alert">
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div
          className={`flex gap-3 border-t px-6 py-4 ${
            isDark ? "border-white/10" : "border-gray-100"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            disabled={deleteLane.isPending}
            className={`flex-1 rounded-full border py-3 text-sm font-medium transition-colors disabled:opacity-50 ${
              isDark
                ? "border-white/20 bg-transparent text-white hover:bg-white/5"
                : "border-gray-200 bg-white text-black hover:bg-gray-50"
            }`}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteLane.isPending}
            className="flex-1 rounded-full bg-red-500 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleteLane.isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
