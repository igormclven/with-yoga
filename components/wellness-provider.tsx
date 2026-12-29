"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  createWellnessStore,
  type WellnessSnapshot,
  type WellnessStore,
} from "@/lib/wellness-store";

interface WellnessContextValue extends WellnessSnapshot {
  saveCheckIn: WellnessStore["saveCheckIn"];
  toggleBooking: WellnessStore["toggleBooking"];
  resetDemo: WellnessStore["resetDemo"];
}

const WellnessContext = createContext<WellnessContextValue | null>(null);

export function WellnessProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createWellnessStore);
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  const value = useMemo<WellnessContextValue>(
    () => ({
      ...snapshot,
      saveCheckIn: store.saveCheckIn,
      toggleBooking: store.toggleBooking,
      resetDemo: store.resetDemo,
    }),
    [snapshot, store],
  );

  return (
    <WellnessContext.Provider value={value}>
      {children}
    </WellnessContext.Provider>
  );
}

export function useWellness(): WellnessContextValue {
  const context = useContext(WellnessContext);
  if (!context) {
    throw new Error("useWellness debe usarse dentro de WellnessProvider");
  }
  return context;
}
