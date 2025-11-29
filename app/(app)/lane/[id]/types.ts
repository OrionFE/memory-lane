export interface Memory {
  id: string;
  laneId: string;
  title: string;
  description: string;
  timestamp: string;
  images: string[];
}

export interface MemoryLane {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  memoryCount: number;
  date: string;
}
