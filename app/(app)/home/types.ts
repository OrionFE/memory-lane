export interface MemoryLane {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  memoryCount: number;
  date: string;
}

export type ViewMode = "fullscreen" | "grid";

export type DateFilterMode = "all" | "year" | "month" | "day";

export interface DateFilterState {
  mode: DateFilterMode;
  year: number | null;
  month: number | null;
  day: number | null;
}
