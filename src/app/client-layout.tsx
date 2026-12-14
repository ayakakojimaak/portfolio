"use client";

import { ThemeProvider } from "next-themes";

interface ClientLayoutProps {
  children: React.ReactNode;
}

export function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange enableColorScheme={false}>
      {children}
    </ThemeProvider>
  );
}
