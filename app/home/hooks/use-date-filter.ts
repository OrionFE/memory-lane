import { useState, useMemo, useCallback } from "react";
import type { MemoryLane, DateFilterMode, DateFilterState } from "../types";

interface UseDateFilterResult {
  state: DateFilterState;
  availableYears: number[];
  availableMonths: number[];
  availableDays: number[];
  filteredLanes: MemoryLane[];
  selectYear: (year: number) => void;
  selectMonth: (month: number) => void;
  selectDay: (day: number) => void;
  reset: () => void;
  getFilterTitle: () => string;
}

export function useDateFilter(lanes: MemoryLane[]): UseDateFilterResult {
  const [mode, setMode] = useState<DateFilterMode>("all");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const availableYears = useMemo(() => {
    const years = new Set(
      lanes.map((lane) => new Date(lane.date).getFullYear())
    );
    return Array.from(years).sort((a, b) => b - a);
  }, [lanes]);

  const availableMonths = useMemo(() => {
    if (!selectedYear) return [];
    const months = new Set(
      lanes
        .filter((lane) => new Date(lane.date).getFullYear() === selectedYear)
        .map((lane) => new Date(lane.date).getMonth())
    );
    return Array.from(months).sort((a, b) => b - a);
  }, [lanes, selectedYear]);

  const availableDays = useMemo(() => {
    if (!selectedYear || selectedMonth === null) return [];
    const days = new Set(
      lanes
        .filter((lane) => {
          const date = new Date(lane.date);
          return (
            date.getFullYear() === selectedYear &&
            date.getMonth() === selectedMonth
          );
        })
        .map((lane) => new Date(lane.date).getDate())
    );
    return Array.from(days).sort((a, b) => b - a);
  }, [lanes, selectedYear, selectedMonth]);

  const filteredLanes = useMemo(() => {
    return lanes.filter((lane) => {
      const date = new Date(lane.date);
      if (mode === "all") return true;
      if (mode === "year" && selectedYear) {
        return date.getFullYear() === selectedYear;
      }
      if (mode === "month" && selectedYear && selectedMonth !== null) {
        return (
          date.getFullYear() === selectedYear &&
          date.getMonth() === selectedMonth
        );
      }
      if (
        mode === "day" &&
        selectedYear &&
        selectedMonth !== null &&
        selectedDay !== null
      ) {
        return (
          date.getFullYear() === selectedYear &&
          date.getMonth() === selectedMonth &&
          date.getDate() === selectedDay
        );
      }
      return true;
    });
  }, [lanes, mode, selectedYear, selectedMonth, selectedDay]);

  const selectYear = useCallback((year: number) => {
    setSelectedYear(year);
    setSelectedMonth(null);
    setSelectedDay(null);
    setMode("year");
  }, []);

  const selectMonth = useCallback((month: number) => {
    setSelectedMonth(month);
    setSelectedDay(null);
    setMode("month");
  }, []);

  const selectDay = useCallback((day: number) => {
    setSelectedDay(day);
    setMode("day");
  }, []);

  const reset = useCallback(() => {
    setMode("all");
    setSelectedYear(null);
    setSelectedMonth(null);
    setSelectedDay(null);
  }, []);

  const getFilterTitle = useCallback(() => {
    if (mode === "all") return "All Memory Lanes";
    if (mode === "year") return `Memories from ${selectedYear}`;
    if (mode === "month" && selectedYear && selectedMonth !== null) {
      const monthName = new Date(
        selectedYear,
        selectedMonth
      ).toLocaleDateString("en-US", { month: "long" });
      return `${monthName} ${selectedYear}`;
    }
    if (
      mode === "day" &&
      selectedYear &&
      selectedMonth !== null &&
      selectedDay !== null
    ) {
      const dateStr = new Date(
        selectedYear,
        selectedMonth,
        selectedDay
      ).toLocaleDateString("en-US", { month: "long", day: "numeric" });
      return `${dateStr}, ${selectedYear}`;
    }
    return "All Memory Lanes";
  }, [mode, selectedYear, selectedMonth, selectedDay]);

  return {
    state: {
      mode,
      year: selectedYear,
      month: selectedMonth,
      day: selectedDay,
    },
    availableYears,
    availableMonths,
    availableDays,
    filteredLanes,
    selectYear,
    selectMonth,
    selectDay,
    reset,
    getFilterTitle,
  };
}
