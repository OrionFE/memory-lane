"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { useUpdateMemory } from "@/lib/query/hooks";
import { uploadImage } from "@/lib/supabase/storage";
import { useTheme } from "@/app/context/theme-context";
import type { Memory } from "@/lib/supabase/types";

interface EditMemoryModalProps {
  memory: Memory;
  onClose: () => void;
  onSuccess?: () => void;
}

interface ImageFile {
  file?: File;
  preview: string;
  isExisting: boolean;
}

const MAX_IMAGES = 4;

export function EditMemoryModal({
  memory,
  onClose,
  onSuccess,
}: EditMemoryModalProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const updateMemory = useUpdateMemory();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(memory.title);
  const [description, setDescription] = useState(memory.description);
  const [date, setDate] = useState(
    () => new Date(memory.timestamp).toISOString().split("T")[0]
  );
  const [time, setTime] = useState(() =>
    new Date(memory.timestamp).toTimeString().slice(0, 5)
  );
  const [images, setImages] = useState<ImageFile[]>(() =>
    memory.images.map((url) => ({ preview: url, isExisting: true }))
  );
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const isValid =
    title.trim() && description.trim() && date && time && images.length >= 1;

  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;

      const remainingSlots = MAX_IMAGES - images.length;
      const filesToAdd = files.slice(0, remainingSlots);

      for (const file of filesToAdd) {
        if (!file.type.startsWith("image/")) {
          setError("Please select only image files");
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          setError("Each image must be less than 5MB");
          return;
        }
      }

      const newImages: ImageFile[] = filesToAdd.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        isExisting: false,
      }));

      setImages((prev) => [...prev, ...newImages]);
      setError("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [images.length]
  );

  const handleRemoveImage = useCallback((index: number) => {
    setImages((prev) => {
      const updated = [...prev];
      if (!updated[index].isExisting) {
        URL.revokeObjectURL(updated[index].preview);
      }
      updated.splice(index, 1);
      return updated;
    });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (images.length === 0) {
        setError("Please add at least one image");
        return;
      }

      if (!title.trim() || !description.trim() || !date || !time) {
        setError("Please fill in all fields");
        return;
      }

      setIsUploading(true);

      try {
        // Upload new images and keep existing URLs
        const imageUrls: string[] = [];
        for (const img of images) {
          if (img.isExisting) {
            imageUrls.push(img.preview);
          } else if (img.file) {
            const url = await uploadImage(img.file, "memories");
            imageUrls.push(url);
          }
        }

        const timestamp = new Date(`${date}T${time}`).toISOString();

        await updateMemory.mutateAsync({
          id: memory.id,
          title: title.trim(),
          description: description.trim(),
          timestamp,
          images: imageUrls,
        });

        // Cleanup new image previews
        images
          .filter((img) => !img.isExisting)
          .forEach((img) => URL.revokeObjectURL(img.preview));

        onSuccess?.();
        onClose();
      } catch (err) {
        console.error("Failed to update memory:", err);
        setError("Failed to update memory. Please try again.");
      } finally {
        setIsUploading(false);
      }
    },
    [
      images,
      title,
      description,
      date,
      time,
      memory.id,
      updateMemory,
      onSuccess,
      onClose,
    ]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      images
        .filter((img) => !img.isExisting)
        .forEach((img) => URL.revokeObjectURL(img.preview));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isSubmitting = isUploading || updateMemory.isPending;

  // Use portal to render at document root (fixes z-index issues with transforms)
  if (typeof document === "undefined") return null;

  return createPortal(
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
        className={`w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl ${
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
              Edit Memory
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
              placeholder="What happened?"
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
              placeholder="Tell the story..."
              rows={3}
              className={`w-full resize-none rounded-xl border px-4 py-3 transition-colors focus:outline-none ${
                isDark
                  ? "border-white/10 bg-white/5 text-white placeholder:text-white/30 focus:border-white/30"
                  : "border-gray-200 bg-gray-50 text-black placeholder:text-gray-400 focus:border-black focus:bg-white"
              }`}
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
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
            <div>
              <label
                className={`mb-1.5 block text-sm font-medium ${
                  isDark ? "text-white/70" : "text-black"
                }`}
              >
                Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={`w-full rounded-xl border px-4 py-3 transition-colors focus:outline-none ${
                  isDark
                    ? "border-white/10 bg-white/5 text-white focus:border-white/30 scheme-dark"
                    : "border-gray-200 bg-gray-50 text-black focus:border-black focus:bg-white"
                }`}
              />
            </div>
          </div>

          {/* Images */}
          <div>
            <label
              className={`mb-1.5 block text-sm font-medium ${
                isDark ? "text-white/70" : "text-black"
              }`}
            >
              Photos <span className="text-red-500">*</span>
              <span
                className={`ml-2 font-normal ${
                  isDark ? "text-white/40" : "text-gray-400"
                }`}
              >
                ({images.length}/{MAX_IMAGES})
              </span>
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
              multiple
              onChange={handleFileChange}
              className="sr-only"
            />

            <div className="grid grid-cols-4 gap-2">
              {images.map((img, index) => (
                <div
                  key={index}
                  className="relative aspect-square overflow-hidden rounded-xl"
                >
                  <img
                    src={img.preview}
                    alt={`Preview ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                  >
                    <svg
                      className="h-3 w-3"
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
              ))}

              {images.length < MAX_IMAGES && (
                <button
                  type="button"
                  onClick={openFilePicker}
                  className={`flex aspect-square flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors ${
                    isDark
                      ? "border-white/20 text-white/40 hover:border-white/40 hover:text-white/60"
                      : "border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-500"
                  }`}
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
                      strokeWidth={1.5}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              )}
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
    </motion.div>,
    document.body
  );
}
