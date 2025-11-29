"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

export interface TimelineItem {
  id: string;
  date: string;
  [key: string]: unknown;
}

interface TimelineWheelProps<T extends TimelineItem> {
  items: T[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function TimelineWheel<T extends TimelineItem>({
  items,
  activeIndex,
  onSelect,
}: TimelineWheelProps<T>) {
  // Group by month-year
  const timelineData = useMemo(() => {
    return items.map((item, index) => {
      const date = new Date(item.date);
      return {
        index,
        month: date.toLocaleDateString("en-US", { month: "short" }),
        year: date.getFullYear(),
        day: date.getDate(),
        item,
      };
    });
  }, [items]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="flex flex-col items-center gap-1"
    >
      {/* Timeline track */}
      <div className="relative flex flex-col items-center">
        {/* Vertical line */}
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/20" />

        {timelineData.map((data, i) => {
          const isActive = i === activeIndex;
          const distance = Math.abs(i - activeIndex);

          return (
            <motion.button
              key={data.item.id}
              onClick={() => onSelect(i)}
              className="relative z-10 flex items-center gap-4 py-3"
              animate={{
                opacity: isActive ? 1 : Math.max(0.3, 1 - distance * 0.25),
                scale: isActive ? 1 : 0.9,
              }}
              transition={{ duration: 0.3 }}
              whileHover={{ opacity: 1, scale: 1 }}
            >
              {/* Dot */}
              <motion.div
                className="relative flex h-3 w-3 items-center justify-center"
                animate={{ scale: isActive ? 1.5 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`h-full w-full rounded-full transition-colors duration-300 ${
                    isActive ? "bg-white" : "bg-white/40"
                  }`}
                />
                {isActive && (
                  <motion.div
                    layoutId="activeRing"
                    className="absolute inset-0 rounded-full ring-2 ring-white/50"
                    style={{ margin: "-4px" }}
                  />
                )}
              </motion.div>

              {/* Date label */}
              <div className="flex items-baseline gap-1.5 text-right">
                <motion.span
                  className="font-playfair text-lg tabular-nums text-white"
                  animate={{ opacity: isActive ? 1 : 0.5 }}
                >
                  {data.day}
                </motion.span>
                <motion.span
                  className="font-playfair text-lg tabular-nums text-white"
                  animate={{ opacity: isActive ? 1 : 0.5 }}
                >
                  {data.month}
                </motion.span>
                <motion.span
                  className="text-xs text-white/50"
                  animate={{ opacity: isActive ? 0.7 : 0.3 }}
                >
                  {data.year}
                </motion.span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
