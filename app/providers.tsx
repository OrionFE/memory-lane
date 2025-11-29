"use client";

import { QueryProvider } from "@/lib/query/provider";
import { AuthProvider } from "@/app/context/auth-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>{children}</AuthProvider>
    </QueryProvider>
  );
}
