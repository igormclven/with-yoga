"use client";

import { FontLoader, ThemeProvider } from "@gympass/yoga";
import type { ReactNode } from "react";

import { brandTheme } from "@/lib/theme";

export function YogaProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={brandTheme}>
      <FontLoader />
      {children}
    </ThemeProvider>
  );
}
