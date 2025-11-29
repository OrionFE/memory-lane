// Re-export MemoryLane from Supabase types
export type { MemoryLane } from "@/lib/supabase/types";

export type ViewMode = "fullscreen" | "grid";

export type DateFilterMode = "all" | "year" | "month" | "day";

export interface DateFilterState {
  mode: DateFilterMode;
  year: number | null;
  month: number | null;
  day: number | null;
}
