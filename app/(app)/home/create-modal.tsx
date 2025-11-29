"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useCreateLane } from "@/lib/query/hooks";
import { uploadImage } from "@/lib/supabase/storage";
import { useAuth } from "@/app/context/auth-context";

interface CreateModalProps {
  onClose: () => void;
}

export function CreateModal({ onClose }: CreateModalProps) {
  const router = useRouter();
  const { user } = useAuth();
  const createLane = useCreateLane();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(() => {
    return new Date().toISOString().split("T")[0];
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const isValid = title.trim() && description.trim() && date && imageFile;

  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please select an image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image must be less than 5MB");
        return;
      }

      // Revoke previous preview URL to prevent memory leaks
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError("");
    },
    [imagePreview]
  );

  const handleRemoveImage = useCallback(() => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview(null);

    // Reset input value so same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [imagePreview]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (!user) {
        setError("You must be logged in to create a memory lane");
        return;
      }

      if (!imageFile) {
        setError("Please select a cover image");
        return;
      }

      if (!title.trim() || !description.trim() || !date) {
        setError("Please fill in all fields");
        return;
      }

      setIsUploading(true);

      try {
        // Upload image to Supabase Storage
        const imageUrl = await uploadImage(imageFile, "lanes");

        // Create the memory lane
        const lane = await createLane.mutateAsync({
          title: title.trim(),
          description: description.trim(),
          date,
          cover_image: imageUrl,
          user_id: user.id,
        });

        onClose();
        router.push(`/lane/${lane.id}`);
      } catch (err) {
        console.error("Failed to create memory lane:", err);
        setError("Failed to create memory lane. Please try again.");
      } finally {
        setIsUploading(false);
      }
    },
    [user, imageFile, title, description, date, createLane, onClose, router]
  );

  const isSubmitting = isUploading || createLane.isPending;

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
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-gray-100 px-6 py-4">
          <h2 className="font-playfair text-2xl text-black">New Memory Lane</h2>
          <p className="mt-1 text-sm text-gray-500">
            Create a new collection of memories
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Title */}
          <div>
            <label
              htmlFor="lane-title"
              className="mb-1.5 block text-sm font-medium text-black"
            >
              Title <span className="text-red-500">*</span>
            </label>
            <input
              id="lane-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Summer Vacation 2024"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-black placeholder:text-gray-400 transition-colors focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="lane-description"
              className="mb-1.5 block text-sm font-medium text-black"
            >
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="lane-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this collection about?"
              rows={2}
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-black placeholder:text-gray-400 transition-colors focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          {/* Date */}
          <div>
            <label
              htmlFor="lane-date"
              className="mb-1.5 block text-sm font-medium text-black"
            >
              Date <span className="text-red-500">*</span>
            </label>
            <input
              id="lane-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-black transition-colors focus:border-black focus:bg-white focus:outline-none"
            />
          </div>

          {/* Cover Image */}
          <div>
            <span className="mb-1.5 block text-sm font-medium text-black">
              Cover Image <span className="text-red-500">*</span>
            </span>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload cover image"
            />

            {imagePreview ? (
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={imagePreview}
                  alt="Cover preview"
                  className="h-40 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                  aria-label="Remove image"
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
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={openFilePicker}
                className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-gray-400 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:text-gray-500 focus:border-black focus:outline-none"
              >
                <svg
                  className="h-8 w-8"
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
                <span className="text-sm font-medium">
                  Click to upload cover image
                </span>
                <span className="text-xs">PNG, JPG, GIF, WebP up to 5MB</span>
              </button>
            )}
          </div>

          {/* Error */}
          {error && (
            <p className="text-center text-sm text-red-500" role="alert">
              {error}
            </p>
          )}
        </form>

        {/* Footer */}
        <div className="flex gap-3 border-t border-gray-100 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1 rounded-full border border-gray-200 bg-white py-3 text-sm font-medium text-black transition-colors hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isValid || isSubmitting}
            className="flex-1 rounded-full bg-black py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Creating..." : "Create"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
