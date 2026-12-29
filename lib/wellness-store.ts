import { toDateKey } from "@/lib/dates";
import {
  WELLNESS_STORAGE_KEY,
  clearWellnessState,
  loadWellnessState,
  saveWellnessState,
} from "@/lib/wellness-storage";
import {
  toggleBooking as toggleBookingInState,
  upsertCheckIn,
} from "@/lib/wellness-selectors";
import {
  createEmptyWellnessState,
  type WellnessState,
} from "@/lib/wellness-types";
import type { ValidatedCheckIn } from "@/lib/wellness-validation";

export interface WellnessSnapshot {
  ready: boolean;
  todayKey: string | null;
  state: WellnessState;
  resetVersion: number;
}

export interface WellnessStore {
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => WellnessSnapshot;
  getServerSnapshot: () => WellnessSnapshot;
  saveCheckIn: (values: ValidatedCheckIn) => void;
  toggleBooking: (activitySlug: string, slotId: string) => void;
  resetDemo: () => void;
}

const serverSnapshot: WellnessSnapshot = {
  ready: false,
  todayKey: null,
  state: createEmptyWellnessState(),
  resetVersion: 0,
};

export function createWellnessStore(): WellnessStore {
  let snapshot: WellnessSnapshot = serverSnapshot;
  let initialized = false;
  let storageHandler: ((event: StorageEvent) => void) | null = null;
  const listeners = new Set<() => void>();

  function notify() {
    for (const listener of listeners) {
      listener();
    }
  }

  function updateState(updater: (state: WellnessState) => WellnessState) {
    snapshot = {
      ...snapshot,
      state: updater(snapshot.state),
    };
    saveWellnessState(snapshot.state);
    notify();
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);

    if (!initialized) {
      initialized = true;
      snapshot = {
        ready: true,
        todayKey: toDateKey(new Date()),
        state: loadWellnessState(),
        resetVersion: snapshot.resetVersion,
      };
      listener();
    }

    if (!storageHandler && typeof window !== "undefined") {
      storageHandler = (event: StorageEvent) => {
        if (event.key === null || event.key === WELLNESS_STORAGE_KEY) {
          snapshot = {
            ...snapshot,
            state: loadWellnessState(),
            resetVersion: snapshot.resetVersion + 1,
          };
          notify();
        }
      };
      window.addEventListener("storage", storageHandler);
    }

    return () => {
      listeners.delete(listener);
      if (listeners.size === 0 && storageHandler) {
        window.removeEventListener("storage", storageHandler);
        storageHandler = null;
      }
    };
  }

  function getSnapshot() {
    return snapshot;
  }

  function getServerSnapshot() {
    return serverSnapshot;
  }

  function saveCheckIn(values: ValidatedCheckIn) {
    if (!snapshot.todayKey) {
      return;
    }
    const checkIn = {
      date: snapshot.todayKey,
      ...values,
      updatedAt: new Date().toISOString(),
    };
    updateState((state) => upsertCheckIn(state, checkIn));
  }

  function toggleBooking(activitySlug: string, slotId: string) {
    updateState((state) =>
      toggleBookingInState(state, activitySlug, slotId, new Date()),
    );
  }

  function resetDemo() {
    clearWellnessState();
    snapshot = {
      ...snapshot,
      state: createEmptyWellnessState(),
      resetVersion: snapshot.resetVersion + 1,
    };
    saveWellnessState(snapshot.state);
    notify();
  }

  return {
    subscribe,
    getSnapshot,
    getServerSnapshot,
    saveCheckIn,
    toggleBooking,
    resetDemo,
  };
}
