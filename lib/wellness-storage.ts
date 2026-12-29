import {
  createEmptyWellnessState,
  habitIds,
  type Booking,
  type DailyCheckIn,
  type HabitId,
  type WellnessState,
} from "@/lib/wellness-types";
import { parseDateKey, toDateKey } from "@/lib/dates";

export const WELLNESS_STORAGE_KEY = "with-yoga:wellness:v1";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = parseDateKey(value);
  return !Number.isNaN(date.getTime()) && toDateKey(date) === value;
}

function sanitizeHabits(value: unknown): HabitId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const unique = new Set<HabitId>();
  for (const item of value) {
    if (typeof item === "string" && habitIds.includes(item as HabitId)) {
      unique.add(item as HabitId);
    }
  }
  return [...unique];
}

function sanitizeCheckIn(value: unknown): DailyCheckIn | null {
  if (!isRecord(value)) {
    return null;
  }

  const { date, mood, energy, sleepHours, notes, updatedAt } = value;
  if (
    typeof date !== "string" ||
    typeof mood !== "number" ||
    !Number.isInteger(mood) ||
    mood < 1 ||
    mood > 5 ||
    typeof energy !== "number" ||
    !Number.isInteger(energy) ||
    energy < 1 ||
    energy > 5 ||
    typeof sleepHours !== "number" ||
    !Number.isFinite(sleepHours) ||
    sleepHours <= 0 ||
    sleepHours > 24
  ) {
    return null;
  }

  return {
    date,
    mood,
    energy,
    sleepHours,
    habits: sanitizeHabits(value.habits),
    notes: typeof notes === "string" ? notes : "",
    updatedAt: typeof updatedAt === "string" ? updatedAt : "",
  };
}

function sanitizeBooking(value: unknown): Booking | null {
  if (!isRecord(value)) {
    return null;
  }

  const { id, activitySlug, slotId, createdAt } = value;
  if (
    typeof id !== "string" ||
    !id ||
    typeof activitySlug !== "string" ||
    !activitySlug ||
    typeof slotId !== "string" ||
    !slotId
  ) {
    return null;
  }

  return {
    id,
    activitySlug,
    slotId,
    createdAt: typeof createdAt === "string" ? createdAt : "",
  };
}

export function sanitizeWellnessState(input: unknown): WellnessState {
  const state = createEmptyWellnessState();

  if (!isRecord(input)) {
    return state;
  }

  if (isRecord(input.checkIns)) {
    for (const [key, value] of Object.entries(input.checkIns)) {
      if (!isValidDateKey(key)) {
        continue;
      }
      const checkIn = sanitizeCheckIn(value);
      if (checkIn && checkIn.date === key) {
        state.checkIns[key] = checkIn;
      }
    }
  }

  if (Array.isArray(input.bookings)) {
    const ids = new Set<string>();
    for (const value of input.bookings) {
      const booking = sanitizeBooking(value);
      if (booking && !ids.has(booking.id)) {
        ids.add(booking.id);
        state.bookings.push(booking);
      }
    }
  }

  return state;
}

function getBrowserStorage(): StorageLike | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function loadWellnessState(storage?: StorageLike): WellnessState {
  const target = storage ?? getBrowserStorage();
  if (!target) {
    return createEmptyWellnessState();
  }

  try {
    const raw = target.getItem(WELLNESS_STORAGE_KEY);
    if (!raw) {
      return createEmptyWellnessState();
    }
    return sanitizeWellnessState(JSON.parse(raw) as unknown);
  } catch {
    return createEmptyWellnessState();
  }
}

export function saveWellnessState(
  state: WellnessState,
  storage?: StorageLike,
): void {
  const target = storage ?? getBrowserStorage();
  if (!target) {
    return;
  }

  try {
    target.setItem(WELLNESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Si el almacenamiento está lleno o bloqueado, la app sigue funcionando en memoria.
  }
}

export function clearWellnessState(storage?: StorageLike): void {
  const target = storage ?? getBrowserStorage();
  if (!target) {
    return;
  }

  try {
    target.removeItem(WELLNESS_STORAGE_KEY);
  } catch {
    // Ignoramos errores de almacenamiento al restablecer la demo.
  }
}
