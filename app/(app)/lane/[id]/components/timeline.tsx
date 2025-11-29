"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useTheme } from "@/app/context/theme-context";

interface TimelineProps {
  children: React.ReactNode;
}

export function Timeline({ children }: TimelineProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 50%", "end end"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const endMarkerOpacity = useTransform(scrollYProgress, [0.9, 1], [0.3, 1]);

  return (
    <div ref={containerRef} className="relative px-6 py-12 md:px-12 md:py-20">
      {/* Timeline line */}
      <div className="pointer-events-none absolute inset-y-12 left-0 right-0 px-6 md:inset-y-20 md:px-12">
        <div className="mx-auto h-full max-w-4xl">
          <div className="relative h-full">
            {/* Background line */}
            <div
              className={`absolute -left-8 bottom-0 top-0 hidden w-px md:block ${
                isDark ? "bg-white/10" : "bg-black/10"
              }`}
            />
            {/* Animated fill line */}
            <motion.div
              className={`absolute -left-8 top-0 hidden w-px origin-top md:block ${
                isDark ? "bg-white" : "bg-neutral-900"
              }`}
              style={{ height: lineHeight }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl">
        <div className="space-y-16 md:space-y-20">{children}</div>

        {/* End marker */}
        <div className="relative mt-16 md:mt-20">
          <motion.div
            className={`absolute -left-[37px] top-0.5 hidden h-2.5 w-2.5 rounded-full md:block ${
              isDark ? "bg-white" : "bg-neutral-900"
            }`}
            style={{ opacity: endMarkerOpacity }}
          />
          <motion.p
            className={`text-sm ${isDark ? "text-white" : "text-neutral-900"}`}
            style={{ opacity: endMarkerOpacity }}
          >
            End of memories
          </motion.p>
        </div>
      </div>
    </div>
  );
}
