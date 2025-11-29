"use client";

import { use, useState, useCallback } from "react";
import { notFound } from "next/navigation";
import { AnimatePresence } from "motion/react";
import { useTheme } from "@/app/context/theme-context";
import { mockMemoryLanes } from "@/__mocks__/memory-lanes";
import { getMemoriesByLaneId } from "@/__mocks__/memories";
import { LaneNavbar } from "./components/lane-navbar";
import { LaneHeader } from "./components/lane-header";
import { Timeline } from "./components/timeline";
import { MemoryCard } from "./components/memory-card";
import { AddMemoryModal } from "./components/add-memory-modal";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LanePage({ params }: PageProps) {
  const { id } = use(params);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [showAddModal, setShowAddModal] = useState(false);

  const lane = mockMemoryLanes.find((l) => l.id === id);

  if (!lane) {
    notFound();
  }

  const memories = getMemoriesByLaneId(id);

  const handleAddMemory = useCallback(() => {
    setShowAddModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowAddModal(false);
  }, []);

  return (
    <div
      className={`min-h-screen ${isDark ? "bg-neutral-950" : "bg-stone-50"}`}
    >
      {/* Fixed navbar */}
      <LaneNavbar title={lane.title} onAddMemory={handleAddMemory} />

      {/* Hero header */}
      <LaneHeader lane={lane} memoryCount={memories.length} />

      {/* Timeline with memories */}
      <Timeline>
        {memories.map((memory, index) => (
          <MemoryCard key={memory.id} memory={memory} index={index} />
        ))}
      </Timeline>

      {/* Add memory modal */}
      <AnimatePresence>
        {showAddModal && <AddMemoryModal onClose={handleCloseModal} />}
      </AnimatePresence>
    </div>
  );
}
