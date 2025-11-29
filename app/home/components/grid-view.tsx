"use client";

import { motion, AnimatePresence } from "motion/react";
import { DateFilter } from "./date-filter";
import { MemoryLaneCard } from "./memory-lane-card";
import type { MemoryLane, DateFilterState } from "../types";

interface GridViewProps {
  lanes: MemoryLane[];
  allLanes: MemoryLane[];
  filterState: DateFilterState;
  filterTitle: string;
  availableYears: number[];
  availableMonths: number[];
  availableDays: number[];
  onYearSelect: (year: number) => void;
  onMonthSelect: (month: number) => void;
  onDaySelect: (day: number) => void;
  onFilterReset: () => void;
  onLaneSelect: (index: number) => void;
}

export function GridView({
  lanes,
  allLanes,
  filterState,
  filterTitle,
  availableYears,
  availableMonths,
  availableDays,
  onYearSelect,
  onMonthSelect,
  onDaySelect,
  onFilterReset,
  onLaneSelect,
}: GridViewProps) {
  return (
    <motion.div
      key="grid-view"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 overflow-y-auto bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950"
    >
      <GridBackground />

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

        <LaneGrid lanes={lanes} allLanes={allLanes} onSelect={onLaneSelect} />

        <EmptyState show={lanes.length === 0} />
      </div>
    </motion.div>
  );
}

function GridBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }}
    />
  );
}

function LaneGrid({
  lanes,
  allLanes,
  onSelect,
}: {
  lanes: MemoryLane[];
  allLanes: MemoryLane[];
  onSelect: (index: number) => void;
}) {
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
        {lanes.map((lane, index) => {
          const originalIndex = allLanes.findIndex((l) => l.id === lane.id);
          return (
            <MemoryLaneCard
              key={lane.id}
              lane={lane}
              index={index}
              onClick={() => onSelect(originalIndex)}
            />
          );
        })}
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

function EmptyState({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-12 flex flex-col items-center justify-center py-12 text-center"
        >
          <div className="rounded-full bg-white/5 p-6">
            <svg
              className="h-12 w-12 text-white/30"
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
          <p className="mt-4 text-lg text-white/50">No memories found</p>
          <p className="mt-1 text-sm text-white/30">
            Try selecting a different date
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
