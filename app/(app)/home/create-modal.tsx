"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface CreateModalProps {
  onClose: () => void;
}

export function CreateModal({ onClose }: CreateModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-playfair text-2xl italic text-black">
          New Memory Lane
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Create a new collection of memories
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-black">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Summer Vacation 2024"
              className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-black placeholder:text-gray-400 transition-all duration-200 focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-black">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A brief description"
              className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-black placeholder:text-gray-400 transition-all duration-200 focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={onClose}
              className="flex-1 rounded-full border border-gray-200 bg-white py-3 text-sm font-medium text-black transition-colors hover:bg-gray-50"
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="flex-1 rounded-full bg-black py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Create
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}
