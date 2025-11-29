"use client";

import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import { DateFilter } from "./date-filter";
import { MemoryLaneCard } from "./memory-lane-card";
import type { MemoryLane, DateFilterState } from "../types";

interface GridViewProps {
  lanes: MemoryLane[];
  filterState: DateFilterState;
  filterTitle: string;
  availableYears: number[];
  availableMonths: number[];
  availableDays: number[];
  onYearSelect: (year: number) => void;
  onMonthSelect: (month: number) => void;
  onDaySelect: (day: number) => void;
  onFilterReset: () => void;
}

export function GridView({
  lanes,
  filterState,
  filterTitle,
  availableYears,
  availableMonths,
  availableDays,
  onYearSelect,
  onMonthSelect,
  onDaySelect,
  onFilterReset,
}: GridViewProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.div
      key="grid-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`absolute inset-0 overflow-y-auto ${
        isDark
          ? "bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950"
          : "bg-linear-to-br from-stone-100 via-stone-50 to-stone-100"
      }`}
    >
      <GridBackground isDark={isDark} />

      <div className="relative z-10 px-6 pb-12 pt-24 md:px-12">
        <DateFilter
          state={filterState}
          title={filterTitle}
          count={lanes.length}
          availableYears={availableYears}
          availableMonths={availableMonths}
          availableDays={availableDays}
          onYearSelect={onYearSelect}
          onMonthSelect={onMonthSelect}
          onDaySelect={onDaySelect}
          onReset={onFilterReset}
        />

        <LaneGrid lanes={lanes} />

        <EmptyState show={lanes.length === 0} isDark={isDark} />
      </div>
    </motion.div>
  );
}

function GridBackground({ isDark }: { isDark: boolean }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 bg-[length:40px_40px] opacity-[0.03] ${
        isDark
          ? "bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)]"
          : "bg-[radial-gradient(circle_at_1px_1px,black_1px,transparent_0)]"
      }`}
    />
  );
}

function LaneGrid({ lanes }: { lanes: MemoryLane[] }) {
  const gridClass = getGridClass(lanes.length);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={lanes.map((l) => l.id).join("-")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={`mt-8 grid gap-6 ${gridClass}`}
      >
        {lanes.map((lane, index) => (
          <MemoryLaneCard key={lane.id} lane={lane} index={index} />
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

function getGridClass(count: number): string {
  if (count === 1) return "grid-cols-1 max-w-md";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2 max-w-2xl";
  if (count === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
}

function EmptyState({ show, isDark }: { show: boolean; isDark: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-12 flex flex-col items-center justify-center py-12 text-center"
        >
          <div
            className={`rounded-full p-6 ${
              isDark ? "bg-white/5" : "bg-black/5"
            }`}
          >
            <svg
              className={`h-12 w-12 ${
                isDark ? "text-white/30" : "text-black/30"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </div>
          <p
            className={`mt-4 text-lg ${
              isDark ? "text-white/50" : "text-black/50"
            }`}
          >
            No memories found
          </p>
          <p
            className={`mt-1 text-sm ${
              isDark ? "text-white/30" : "text-black/30"
            }`}
          >
            Try selecting a different date
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
