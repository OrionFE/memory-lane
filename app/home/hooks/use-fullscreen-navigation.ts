import { useState, useEffect, useCallback, useRef } from "react";

interface UseFullscreenNavigationProps {
  totalItems: number;
  isEnabled: boolean;
  throttleMs?: number;
}

interface UseFullscreenNavigationResult {
  activeIndex: number;
  imageLoaded: boolean;
  hasScrolled: boolean;
  imageRef: React.RefObject<HTMLImageElement | null>;
  setActiveIndex: (index: number) => void;
  handleSelect: (index: number) => void;
  setImageLoaded: (loaded: boolean) => void;
}

export function useFullscreenNavigation({
  totalItems,
  isEnabled,
  throttleMs = 300,
}: UseFullscreenNavigationProps): UseFullscreenNavigationResult {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // Handle cached images that load before React hydration
  useEffect(() => {
    if (imageRef.current?.complete) {
      requestAnimationFrame(() => setImageLoaded(true));
    }
  }, [activeIndex]);

  const handleSelect = useCallback((index: number) => {
    setActiveIndex((current) => {
      if (index !== current) {
        setImageLoaded(false);
        return index;
      }
      return current;
    });
  }, []);

  // Scroll/wheel navigation
  useEffect(() => {
    if (!isEnabled) return;

    let isThrottled = false;

    const handleWheel = (e: WheelEvent) => {
      if (isThrottled) return;

      setHasScrolled(true);
      isThrottled = true;
      setTimeout(() => {
        isThrottled = false;
      }, throttleMs);

      if (e.deltaY > 0) {
        setActiveIndex((prev) => Math.min(totalItems - 1, prev + 1));
        setImageLoaded(false);
      } else if (e.deltaY < 0) {
        setActiveIndex((prev) => Math.max(0, prev - 1));
        setImageLoaded(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        setHasScrolled(true);
        setActiveIndex((prev) => Math.min(totalItems - 1, prev + 1));
        setImageLoaded(false);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setHasScrolled(true);
        setActiveIndex((prev) => Math.max(0, prev - 1));
        setImageLoaded(false);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isEnabled, totalItems, throttleMs]);

  return {
    activeIndex,
    imageLoaded,
    hasScrolled,
    imageRef,
    setActiveIndex,
    handleSelect,
    setImageLoaded,
  };
}
