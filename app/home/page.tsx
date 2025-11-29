"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { mockMemoryLanes } from "@/__mocks__/memory-lanes";
import { Navbar } from "@/app/components/navbar";
import { useDateFilter } from "./hooks/use-date-filter";
import { useFullscreenNavigation } from "./hooks/use-fullscreen-navigation";
import { FullscreenView } from "./components/fullscreen-view";
import { FullscreenControls } from "./components/fullscreen-controls";
import { GridView } from "./components/grid-view";
import { CreateModal } from "./create-modal";
import type { ViewMode } from "./types";

export default function HomePage() {
  const [viewMode, setViewMode] = useState<ViewMode>("fullscreen");
  const [showModal, setShowModal] = useState(false);

  const {
    activeIndex,
    imageLoaded,
    hasScrolled,
    imageRef,
    handleSelect,
    setActiveIndex,
    setImageLoaded,
  } = useFullscreenNavigation({
    totalItems: mockMemoryLanes.length,
    isEnabled: viewMode === "fullscreen",
  });

  const dateFilter = useDateFilter(mockMemoryLanes);

  const activeLane = mockMemoryLanes[activeIndex];

  const handleViewModeToggle = useCallback(() => {
    setViewMode((current) =>
      current === "fullscreen" ? "grid" : "fullscreen"
    );
  }, []);

  const handleGridSelect = useCallback(
    (index: number) => {
      setActiveIndex(index);
      setImageLoaded(false);
      setViewMode("fullscreen");
    },
    [setActiveIndex, setImageLoaded]
  );

  const handleCreateNew = useCallback(() => {
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* View modes */}
      <AnimatePresence mode="wait">
        {viewMode === "fullscreen" ? (
          <FullscreenView
            key="fullscreen"
            lane={activeLane}
            imageLoaded={imageLoaded}
            imageRef={imageRef}
            onImageLoad={() => setImageLoaded(true)}
          />
        ) : (
          <GridView
            key="grid"
            lanes={dateFilter.filteredLanes}
            allLanes={mockMemoryLanes}
            filterState={dateFilter.state}
            filterTitle={dateFilter.getFilterTitle()}
            availableYears={dateFilter.availableYears}
            availableMonths={dateFilter.availableMonths}
            availableDays={dateFilter.availableDays}
            onYearSelect={dateFilter.selectYear}
            onMonthSelect={dateFilter.selectMonth}
            onDaySelect={dateFilter.selectDay}
            onFilterReset={dateFilter.reset}
            onLaneSelect={handleGridSelect}
          />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <Navbar
        viewMode={viewMode}
        onViewModeToggle={handleViewModeToggle}
        onCreateNew={handleCreateNew}
      />

      {/* Fullscreen controls */}
      <AnimatePresence>
        {viewMode === "fullscreen" && (
          <FullscreenControls
            lanes={mockMemoryLanes}
            activeLane={activeLane}
            activeIndex={activeIndex}
            hasScrolled={hasScrolled}
            onSelect={handleSelect}
          />
        )}
      </AnimatePresence>

      {/* Create modal */}
      <AnimatePresence>
        {showModal && <CreateModal onClose={handleCloseModal} />}
      </AnimatePresence>
    </div>
  );
}
