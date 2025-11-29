"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { useLanes } from "@/lib/query/hooks";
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

  const { data: lanes = [], isLoading } = useLanes();

  const {
    activeIndex,
    imageLoaded,
    hasScrolled,
    imageRef,
    handleSelect,
    setImageLoaded,
  } = useFullscreenNavigation({
    totalItems: lanes.length,
    isEnabled: viewMode === "fullscreen" && lanes.length > 0,
  });

  const dateFilter = useDateFilter(lanes);

  const activeLane = lanes[activeIndex];

  const handleViewModeToggle = useCallback(() => {
    setViewMode((current) =>
      current === "fullscreen" ? "grid" : "fullscreen"
    );
  }, []);

  const handleCreateNew = useCallback(() => {
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-black">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-transparent" />
          <p className="mt-4 text-sm text-white/50">Loading memory lanes...</p>
        </div>
      </div>
    );
  }

  // Empty state
  if (lanes.length === 0) {
    return (
      <div className="relative flex h-screen w-full items-center justify-center bg-black">
        <Navbar
          viewMode={viewMode}
          onViewModeToggle={handleViewModeToggle}
          onCreateNew={handleCreateNew}
        />
        <div className="text-center">
          <h2 className="font-playfair text-3xl text-white">
            No Memory Lanes Yet
          </h2>
          <p className="mt-3 text-white/50">
            Create your first memory lane to get started
          </p>
          <button
            onClick={handleCreateNew}
            className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
          >
            Create Memory Lane
          </button>
        </div>
        <AnimatePresence>
          {showModal && <CreateModal onClose={handleCloseModal} />}
        </AnimatePresence>
      </div>
    );
  }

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
            filterState={dateFilter.state}
            filterTitle={dateFilter.getFilterTitle()}
            availableYears={dateFilter.availableYears}
            availableMonths={dateFilter.availableMonths}
            availableDays={dateFilter.availableDays}
            onYearSelect={dateFilter.selectYear}
            onMonthSelect={dateFilter.selectMonth}
            onDaySelect={dateFilter.selectDay}
            onFilterReset={dateFilter.reset}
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
        {viewMode === "fullscreen" && activeLane && (
          <FullscreenControls
            lanes={lanes}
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
