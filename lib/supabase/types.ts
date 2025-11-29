export interface Database {
  public: {
    Tables: {
      memory_lanes: {
        Row: {
          id: string;
          title: string;
          description: string;
          cover_image: string;
          date: string;
          user_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          cover_image: string;
          date: string;
          user_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          cover_image?: string;
          date?: string;
          user_id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      memories: {
        Row: {
          id: string;
          lane_id: string;
          title: string;
          description: string;
          timestamp: string;
          images: string[];
          user_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          lane_id: string;
          title: string;
          description: string;
          timestamp: string;
          images: string[];
          user_id: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          lane_id?: string;
          title?: string;
          description?: string;
          timestamp?: string;
          images?: string[];
          user_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "memories_lane_id_fkey";
            columns: ["lane_id"];
            referencedRelation: "memory_lanes";
            referencedColumns: ["id"];
          }
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

// Convenience types
export type MemoryLane = Database["public"]["Tables"]["memory_lanes"]["Row"];
export type MemoryLaneInsert =
  Database["public"]["Tables"]["memory_lanes"]["Insert"];
export type MemoryLaneUpdate =
  Database["public"]["Tables"]["memory_lanes"]["Update"];

export type Memory = Database["public"]["Tables"]["memories"]["Row"];
export type MemoryInsert = Database["public"]["Tables"]["memories"]["Insert"];
export type MemoryUpdate = Database["public"]["Tables"]["memories"]["Update"];
