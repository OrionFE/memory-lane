"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import { useUpdateLane } from "@/lib/query/hooks";
import { uploadImage } from "@/lib/supabase/storage";
import { useTheme } from "@/app/context/theme-context";
import type { MemoryLane } from "@/lib/supabase/types";

interface EditLaneModalProps {
  lane: MemoryLane;
  onClose: () => void;
  onSuccess?: () => void;
}

interface ImageState {
  file?: File;
  preview: string;
  isExisting: boolean;
}

export function EditLaneModal({
  lane,
  onClose,
  onSuccess,
}: EditLaneModalProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const updateLane = useUpdateLane();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(lane.title);
  const [description, setDescription] = useState(lane.description);
  const [date, setDate] = useState(lane.date);
  const [image, setImage] = useState<ImageState>({
    preview: lane.cover_image,
    isExisting: true,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const isValid = title.trim() && description.trim() && date && image.preview;

  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        setError("Please select an image file");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Image must be less than 5MB");
        return;
      }

      // Revoke previous preview if it was a new file
      if (!image.isExisting && image.preview) {
        URL.revokeObjectURL(image.preview);
      }

      setImage({
        file,
        preview: URL.createObjectURL(file),
        isExisting: false,
      });
      setError("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [image]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (!isValid) {
        setError("Please fill in all fields");
        return;
      }

      setIsUploading(true);

      try {
        let coverImageUrl = lane.cover_image;

        // Upload new image if changed
        if (!image.isExisting && image.file) {
          coverImageUrl = await uploadImage(image.file, "lanes");
        }

        await updateLane.mutateAsync({
          id: lane.id,
          title: title.trim(),
          description: description.trim(),
          date,
          cover_image: coverImageUrl,
        });

        // Cleanup preview
        if (!image.isExisting) {
          URL.revokeObjectURL(image.preview);
        }

        onSuccess?.();
        onClose();
      } catch (err) {
        console.error("Failed to update memory lane:", err);
        setError("Failed to update memory lane. Please try again.");
      } finally {
        setIsUploading(false);
      }
    },
    [
      isValid,
      image,
      lane,
      title,
      description,
      date,
      updateLane,
      onSuccess,
      onClose,
    ]
  );

  const isSubmitting = isUploading || updateLane.isPending;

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
        {/* Header */}
        <div
          className={`border-b px-6 py-4 ${
            isDark ? "border-white/10" : "border-gray-100"
          }`}
        >
          <div className="flex items-center justify-between">
            <h2
              className={`font-playfair text-xl ${
                isDark ? "text-white" : "text-black"
              }`}
            >
              Edit Memory Lane
            </h2>
            <button
              onClick={onClose}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                isDark
                  ? "text-white/50 hover:bg-white/10 hover:text-white"
                  : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              }`}
            >
              <svg
                className="h-5 w-5"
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
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Title */}
          <div>
            <label
              className={`mb-1.5 block text-sm font-medium ${
                isDark ? "text-white/70" : "text-black"
              }`}
            >
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Summer Vacation 2024"
              className={`w-full rounded-xl border px-4 py-3 transition-colors focus:outline-none ${
                isDark
                  ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-white/30"
                  : "border-gray-200 bg-gray-50 text-black placeholder:text-gray-400 focus:border-black focus:bg-white"
              }`}
            />
          </div>

          {/* Description */}
          <div>
            <label
              className={`mb-1.5 block text-sm font-medium ${
                isDark ? "text-white/70" : "text-black"
              }`}
            >
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this collection about?"
              rows={2}
              className={`w-full resize-none rounded-xl border px-4 py-3 transition-colors focus:outline-none ${
                isDark
                  ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-white/30"
                  : "border-gray-200 bg-gray-50 text-black placeholder:text-gray-400 focus:border-black focus:bg-white"
              }`}
            />
          </div>

          {/* Date */}
          <div>
            <label
              className={`mb-1.5 block text-sm font-medium ${
                isDark ? "text-white/70" : "text-black"
              }`}
            >
              Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={`w-full rounded-xl border px-4 py-3 transition-colors focus:outline-none ${
                isDark
                  ? "border-white/10 bg-white/5 text-white focus:border-white/30 scheme-dark"
                  : "border-gray-200 bg-gray-50 text-black focus:border-black focus:bg-white"
              }`}
            />
          </div>

          {/* Cover Image */}
          <div>
            <label
              className={`mb-1.5 block text-sm font-medium ${
                isDark ? "text-white/70" : "text-black"
              }`}
            >
              Cover Image <span className="text-red-500">*</span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />

            <div
              className="relative cursor-pointer overflow-hidden rounded-xl"
              onClick={openFilePicker}
            >
              <img
                src={image.preview}
                alt="Cover preview"
                className="h-40 w-full object-cover transition-opacity hover:opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors hover:bg-black/30">
                <span className="rounded-full bg-black/60 px-4 py-2 text-sm text-white opacity-0 transition-opacity hover:opacity-100">
                  Change Image
                </span>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-center text-sm text-red-500" role="alert">
              {error}
            </p>
          )}
        </form>

        {/* Footer */}
        <div
          className={`flex gap-3 border-t px-6 py-4 ${
            isDark ? "border-white/10" : "border-gray-100"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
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
            onClick={handleSubmit}
            disabled={!isValid || isSubmitting}
            className={`flex-1 rounded-full py-3 text-sm font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-50 ${
              isDark
                ? "bg-white text-black hover:opacity-90"
                : "bg-black text-white hover:opacity-90"
            }`}
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
