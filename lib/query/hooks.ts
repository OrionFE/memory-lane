import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase/client";
import type {
  MemoryLane,
  MemoryLaneInsert,
  MemoryLaneUpdate,
  Memory,
  MemoryInsert,
  MemoryUpdate,
} from "@/lib/supabase/types";

// Query keys
export const queryKeys = {
  lanes: ["lanes"] as const,
  lane: (id: string) => ["lanes", id] as const,
  memories: (laneId: string) => ["memories", laneId] as const,
  memory: (id: string) => ["memory", id] as const,
};

// ============ Memory Lanes ============

export function useLanes() {
  return useQuery({
    queryKey: queryKeys.lanes,
    queryFn: async (): Promise<MemoryLane[]> => {
      const { data, error } = await supabase
        .from("memory_lanes")
        .select("*")
        .order("date", { ascending: false });

      if (error) throw error;
      return (data ?? []) as MemoryLane[];
    },
  });
}

export function useLane(id: string) {
  return useQuery({
    queryKey: queryKeys.lane(id),
    queryFn: async (): Promise<MemoryLane | null> => {
      const { data, error } = await supabase
        .from("memory_lanes")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as MemoryLane | null;
    },
    enabled: !!id,
  });
}

export function useCreateLane() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (lane: MemoryLaneInsert): Promise<MemoryLane> => {
      const { data, error } = await supabase
        .from("memory_lanes")
        .insert(lane as never)
        .select()
        .single();

      if (error) throw error;
      return data as MemoryLane;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.lanes });
    },
  });
}

export function useUpdateLane() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: MemoryLaneUpdate & { id: string }): Promise<MemoryLane> => {
      const { data, error } = await supabase
        .from("memory_lanes")
        .update(updates as never)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data as MemoryLane;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.lanes });
      queryClient.invalidateQueries({ queryKey: queryKeys.lane(data.id) });
    },
  });
}

export function useDeleteLane() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      const { error } = await supabase
        .from("memory_lanes")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.lanes });
    },
  });
}

// ============ Memories ============

export function useMemories(laneId: string) {
  return useQuery({
    queryKey: queryKeys.memories(laneId),
    queryFn: async (): Promise<Memory[]> => {
      const { data, error } = await supabase
        .from("memories")
        .select("*")
        .eq("lane_id", laneId)
        .order("timestamp", { ascending: true });

      if (error) throw error;
      return (data ?? []) as Memory[];
    },
    enabled: !!laneId,
  });
}

export function useCreateMemory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (memory: MemoryInsert): Promise<Memory> => {
      const { data, error } = await supabase
        .from("memories")
        .insert(memory as never)
        .select()
        .single();

      if (error) throw error;
      return data as Memory;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.memories(data.lane_id),
      });
    },
  });
}

export function useUpdateMemory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: MemoryUpdate & { id: string }): Promise<Memory> => {
      const { data, error } = await supabase
        .from("memories")
        .update(updates as never)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data as Memory;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.memories(data.lane_id),
      });
    },
  });
}

export function useDeleteMemory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      laneId,
    }: {
      id: string;
      laneId: string;
    }): Promise<{ laneId: string }> => {
      const { error } = await supabase.from("memories").delete().eq("id", id);

      if (error) throw error;
      return { laneId };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.memories(data.laneId),
      });
    },
  });
}
