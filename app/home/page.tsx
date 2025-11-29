"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { TimelineWheel } from "@/app/components/timeline-wheel";
import { CreateModal } from "./create-modal";
import { mockMemoryLanes } from "@/__mocks__/memory-lanes";

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  const activeLane = mockMemoryLanes[activeIndex];

  // Handle cached images that load before React hydration
  useEffect(() => {
    if (imageRef.current?.complete) {
      requestAnimationFrame(() => setImageLoaded(true));
    }
  }, [activeIndex]);

  const formattedDate = new Date(activeLane.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleSelect = useCallback((index: number) => {
    setActiveIndex((current) => {
      if (index !== current) {
        setImageLoaded(false);
        return index;
      }
      return current;
    });
  }, []);

  // Scroll/wheel navigation
  useEffect(() => {
    let isThrottled = false;

    const handleWheel = (e: WheelEvent) => {
      if (isThrottled) return;

      setHasScrolled(true);
      isThrottled = true;
      setTimeout(() => {
        isThrottled = false;
      }, 300);

      if (e.deltaY > 0) {
        setActiveIndex((prev) =>
          Math.min(mockMemoryLanes.length - 1, prev + 1)
        );
        setImageLoaded(false);
      } else if (e.deltaY < 0) {
        setActiveIndex((prev) => Math.max(0, prev - 1));
        setImageLoaded(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        setHasScrolled(true);
        setActiveIndex((prev) =>
          Math.min(mockMemoryLanes.length - 1, prev + 1)
        );
        setImageLoaded(false);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setHasScrolled(true);
        setActiveIndex((prev) => Math.max(0, prev - 1));
        setImageLoaded(false);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Full screen background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeLane.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute inset-0"
        >
          <img
            ref={imageRef}
            src={activeLane.coverImage}
            alt={activeLane.title}
            className={`h-full w-full object-cover transition-opacity duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-black/30" />
      <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-black/40" />

      {/* Floating Navbar */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute left-4 right-4 top-4 z-50 md:left-6 md:right-6"
      >
        <div
          className="mx-auto flex h-12 max-w-5xl items-center justify-between rounded-full px-2"
          style={{
            backgroundColor: "rgba(255,255,255,0.1)",
            backdropFilter: "blur(20px)",
          }}
        >
          <span className="pl-4 font-playfair text-lg text-white">
            Memory Lane
          </span>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowModal(true)}
              className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black"
            >
              New
            </motion.button>
            <Link
              href="/"
              className="px-3 py-1.5 text-sm text-white/70 transition-colors hover:text-white"
            >
              Sign Out
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Right side: Timeline wheel */}
      <div className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 md:block">
        <TimelineWheel
          items={mockMemoryLanes}
          activeIndex={activeIndex}
          onSelect={handleSelect}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-6 pb-20 md:p-12 md:pb-24">
        {/* Active lane info */}
        <div className="max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLane.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm text-white/60">{formattedDate}</p>

              <h1 className="mt-2 font-playfair text-4xl text-white md:text-6xl">
                {activeLane.title}
              </h1>

              <p className="mt-3 text-lg text-white/70">
                {activeLane.description}
              </p>

              <div className="mt-6 flex items-center gap-4">
                <Link href={`/lane/${activeLane.id}`}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
                  >
                    View Memories
                  </motion.button>
                </Link>
                <span className="text-sm text-white/50">
                  {activeLane.memoryCount} memories
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom: Mini thumbnails for mobile + navigation */}
      <div className="absolute bottom-0 left-0 right-0 z-30">
        <div className="flex flex-col gap-4 p-6 md:hidden">
          {/* Mobile timeline dots */}
          <div className="flex items-center justify-center gap-2">
            {mockMemoryLanes.map((_, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-6 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex">
          {mockMemoryLanes.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleSelect(index)}
              className="h-1 flex-1"
              initial={false}
              animate={{
                backgroundColor:
                  index === activeIndex
                    ? "rgba(255,255,255,0.9)"
                    : "rgba(255,255,255,0.15)",
              }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.5)" }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <AnimatePresence>
        {!hasScrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-24 left-1/2 z-20 hidden -translate-x-1/2 md:block"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2 text-white/40"
            >
              <span className="text-xs">Scroll to explore</span>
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
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal */}
      <AnimatePresence>
        {showModal && <CreateModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </div>
  );
}
