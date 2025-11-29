"use client";

import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import type { DateFilterState } from "../types";

interface DateFilterProps {
  state: DateFilterState;
  title: string;
  count: number;
  availableYears: number[];
  availableMonths: number[];
  availableDays: number[];
  onYearSelect: (year: number) => void;
  onMonthSelect: (month: number) => void;
  onDaySelect: (day: number) => void;
  onReset: () => void;
}

export function DateFilter({
  state,
  title,
  count,
  availableYears,
  availableMonths,
  availableDays,
  onYearSelect,
  onMonthSelect,
  onDaySelect,
  onReset,
}: DateFilterProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isFiltered = state.mode !== "all";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="mb-8"
    >
      <FilterHeader
        title={title}
        count={count}
        isFiltered={isFiltered}
        onReset={onReset}
        isDark={isDark}
      />

      <YearSelector
        years={availableYears}
        selectedYear={state.year}
        onSelect={onYearSelect}
        isDark={isDark}
      />

      <MonthSelector
        months={availableMonths}
        selectedYear={state.year}
        selectedMonth={state.month}
        onSelect={onMonthSelect}
        isDark={isDark}
      />

      <DaySelector
        days={availableDays}
        selectedMonth={state.month}
        selectedDay={state.day}
        onSelect={onDaySelect}
        isDark={isDark}
      />
    </motion.div>
  );
}

function FilterHeader({
  title,
  count,
  isFiltered,
  onReset,
  isDark,
}: {
  title: string;
  count: number;
  isFiltered: boolean;
  onReset: () => void;
  isDark: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2
          className={`font-playfair text-3xl md:text-4xl ${
            isDark ? "text-white" : "text-neutral-900"
          }`}
        >
          {title}
        </h2>
        <p className={isDark ? "mt-2 text-white/50" : "mt-2 text-neutral-500"}>
          {count} collection{count !== 1 ? "s" : ""}
        </p>
      </div>

      <AnimatePresence>
        {isFiltered && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={onReset}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
              isDark
                ? "border-white/20 text-white/70 hover:bg-white/10 hover:text-white"
                : "border-neutral-300 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
            }`}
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
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            Clear filter
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function YearSelector({
  years,
  selectedYear,
  onSelect,
  isDark,
}: {
  years: number[];
  selectedYear: number | null;
  onSelect: (year: number) => void;
  isDark: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="mt-6 flex flex-wrap items-center gap-2"
    >
      {years.map((year) => (
        <motion.button
          key={year}
          onClick={() => onSelect(year)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            selectedYear === year
              ? isDark
                ? "bg-white text-black"
                : "bg-neutral-900 text-white"
              : isDark
              ? "border border-white/20 text-white/70 hover:bg-white/10 hover:text-white"
              : "border border-neutral-300 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {year}
        </motion.button>
      ))}
    </motion.div>
  );
}

function MonthSelector({
  months,
  selectedYear,
  selectedMonth,
  onSelect,
  isDark,
}: {
  months: number[];
  selectedYear: number | null;
  selectedMonth: number | null;
  onSelect: (month: number) => void;
  isDark: boolean;
}) {
  if (!selectedYear || months.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-3 flex flex-wrap items-center gap-2 overflow-hidden"
      >
        {months.map((month, index) => (
          <motion.button
            key={month}
            onClick={() => onSelect(month)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
              selectedMonth === month
                ? isDark
                  ? "bg-white/90 text-black"
                  : "bg-neutral-800 text-white"
                : isDark
                ? "border border-white/15 text-white/60 hover:bg-white/10 hover:text-white"
                : "border border-neutral-200 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
          >
            {new Date(selectedYear, month).toLocaleDateString("en-US", {
              month: "short",
            })}
          </motion.button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

function DaySelector({
  days,
  selectedMonth,
  selectedDay,
  onSelect,
  isDark,
}: {
  days: number[];
  selectedMonth: number | null;
  selectedDay: number | null;
  onSelect: (day: number) => void;
  isDark: boolean;
}) {
  if (selectedMonth === null || days.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="mt-3 flex flex-wrap items-center gap-2 overflow-hidden"
      >
        {days.map((day, index) => (
          <motion.button
            key={day}
            onClick={() => onSelect(day)}
            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all ${
              selectedDay === day
                ? isDark
                  ? "bg-white/80 text-black"
                  : "bg-neutral-700 text-white"
                : isDark
                ? "border border-white/10 text-white/50 hover:bg-white/10 hover:text-white"
                : "border border-neutral-200 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.02 }}
          >
            {day}
          </motion.button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
