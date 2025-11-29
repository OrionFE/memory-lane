"use client";

import { useTheme } from "@/app/context/theme-context";

interface LoaderProps {
  message?: string;
  fullScreen?: boolean;
  variant?: "auto" | "dark" | "light";
}

export function Loader({
  message = "Loading...",
  fullScreen = true,
  variant = "auto",
}: LoaderProps) {
  const { theme } = useTheme();
  const isDark = variant === "auto" ? theme === "dark" : variant === "dark";

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className={`h-8 w-8 animate-spin rounded-full border-2 border-t-transparent ${
          isDark ? "border-white/30" : "border-black/30"
        }`}
      />
      <p className={`text-sm ${isDark ? "text-white/50" : "text-neutral-500"}`}>
        {message}
      </p>
    </div>
  );

  if (!fullScreen) {
    return content;
  }

  return (
    <div
      className={`flex min-h-screen w-full items-center justify-center ${
        isDark ? "bg-black" : "bg-stone-50"
      }`}
    >
      {content}
    </div>
  );
}
