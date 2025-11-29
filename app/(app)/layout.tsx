import { ThemeProvider } from "@/app/context/theme-context";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
