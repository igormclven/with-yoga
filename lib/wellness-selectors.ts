import {
  activities,
  getActivityBySlug,
  type Activity,
  type ActivitySlot,
} from "@/lib/activities";
import { addDays, getWeekDays, toDateKey, type WeekDay } from "@/lib/dates";
import {
  HABITS,
  type Booking,
  type DailyCheckIn,
  type WellnessState,
} from "@/lib/wellness-types";

export interface CheckInDay extends WeekDay {
  checkIn: DailyCheckIn | null;
}

export interface WeekSummary {
  days: CheckInDay[];
  count: number;
  averages: {
    mood: number | null;
    energy: number | null;
    sleepHours: number | null;
  };
  habits: Array<{
    id: (typeof HABITS)[number]["id"];
    label: string;
    completedDays: number;
  }>;
}

export interface UpcomingBooking {
  booking: Booking;
  activity: Activity;
  slot: ActivitySlot;
}

export function upsertCheckIn(
  state: WellnessState,
  checkIn: DailyCheckIn,
): WellnessState {
  return {
    ...state,
    checkIns: {
      ...state.checkIns,
      [checkIn.date]: checkIn,
    },
  };
}

export function calculateStreak(
  checkIns: Record<string, DailyCheckIn>,
  today: Date = new Date(),
): number {
  let cursor = new Date(today);
  if (!checkIns[toDateKey(cursor)]) {
    cursor = addDays(cursor, -1);
  }

  let streak = 0;
  for (let i = 0; i < 3660; i += 1) {
    if (!checkIns[toDateKey(cursor)]) {
      break;
    }
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function average(values: number[]): number | null {
  if (values.length === 0) {
    return null;
  }
  const total = values.reduce((sum, value) => sum + value, 0);
  return Math.round((total / values.length) * 10) / 10;
}

export function getWeekSummary(
  checkIns: Record<string, DailyCheckIn>,
  today: Date = new Date(),
): WeekSummary {
  const days = getWeekDays(today).map((day) => ({
    ...day,
    checkIn: checkIns[day.key] ?? null,
  }));
  const entries = days
    .map((day) => day.checkIn)
    .filter((entry): entry is DailyCheckIn => entry !== null);

  return {
    days,
    count: entries.length,
    averages: {
      mood: average(entries.map((entry) => entry.mood)),
      energy: average(entries.map((entry) => entry.energy)),
      sleepHours: average(entries.map((entry) => entry.sleepHours)),
    },
    habits: HABITS.map((habit) => ({
      id: habit.id,
      label: habit.label,
      completedDays: entries.filter((entry) => entry.habits.includes(habit.id))
        .length,
    })),
  };
}

export function getUpcomingBookings(
  state: WellnessState,
  limit?: number,
): UpcomingBooking[] {
  const result: UpcomingBooking[] = [];

  for (const booking of state.bookings) {
    const activity = getActivityBySlug(booking.activitySlug);
    const slot = activity?.slots.find((item) => item.id === booking.slotId);
    if (activity && slot) {
      result.push({ booking, activity, slot });
    }
  }

  result.sort((a, b) => b.booking.createdAt.localeCompare(a.booking.createdAt));
  return typeof limit === "number" ? result.slice(0, limit) : result;
}

export function isSlotBooked(
  bookings: Booking[],
  activitySlug: string,
  slotId: string,
): boolean {
  return bookings.some(
    (booking) =>
      booking.activitySlug === activitySlug && booking.slotId === slotId,
  );
}

export function getSpotsLeft(
  activity: Activity,
  slotId: string,
  bookings: Booking[],
): number {
  const slot = activity.slots.find((item) => item.id === slotId);
  if (!slot) {
    return 0;
  }
  const reserved = bookings.filter(
    (booking) =>
      booking.activitySlug === activity.slug && booking.slotId === slotId,
  ).length;
  return Math.max(0, slot.spots - reserved);
}

export function toggleBooking(
  state: WellnessState,
  activitySlug: string,
  slotId: string,
  now: Date = new Date(),
): WellnessState {
  const existingIndex = state.bookings.findIndex(
    (booking) =>
      booking.activitySlug === activitySlug && booking.slotId === slotId,
  );

  if (existingIndex >= 0) {
    return {
      ...state,
      bookings: state.bookings.filter((_, index) => index !== existingIndex),
    };
  }

  const booking: Booking = {
    id: `${activitySlug}:${slotId}:${now.getTime()}`,
    activitySlug,
    slotId,
    createdAt: now.toISOString(),
  };

  return {
    ...state,
    bookings: [...state.bookings, booking],
  };
}

export function getActivityBookingCount(
  state: WellnessState,
  activitySlug: string,
): number {
  return state.bookings.filter(
    (booking) => booking.activitySlug === activitySlug,
  ).length;
}

export function getTotalActivities(): number {
  return activities.length;
}
