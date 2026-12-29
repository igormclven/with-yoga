import { describe, expect, it } from "vitest";

import { getActivityBySlug } from "@/lib/activities";
import { toDateKey } from "@/lib/dates";
import {
  createEmptyWellnessState,
  type DailyCheckIn,
} from "@/lib/wellness-types";
import {
  calculateStreak,
  getSpotsLeft,
  getUpcomingBookings,
  getWeekSummary,
  isSlotBooked,
  toggleBooking,
  upsertCheckIn,
} from "@/lib/wellness-selectors";

function makeCheckIn(
  date: string,
  overrides: Partial<DailyCheckIn> = {},
): DailyCheckIn {
  return {
    date,
    mood: 3,
    energy: 3,
    sleepHours: 7,
    habits: [],
    notes: "",
    updatedAt: `${date}T08:00:00.000Z`,
    ...overrides,
  };
}

describe("selectores del bienestar", () => {
  it("añade y actualiza check-ins sin mutar el estado", () => {
    const initial = createEmptyWellnessState();
    const first = upsertCheckIn(
      initial,
      makeCheckIn("2026-03-10", { mood: 2 }),
    );
    const second = upsertCheckIn(first, makeCheckIn("2026-03-10", { mood: 5 }));
    expect(Object.keys(initial.checkIns)).toHaveLength(0);
    expect(first.checkIns["2026-03-10"].mood).toBe(2);
    expect(second.checkIns["2026-03-10"].mood).toBe(5);
    expect(second).not.toBe(first);
  });

  it("calcula la racha terminando hoy o ayer", () => {
    const today = new Date(2026, 2, 12, 12);
    const checkIns = {
      "2026-03-10": makeCheckIn("2026-03-10"),
      "2026-03-11": makeCheckIn("2026-03-11"),
      "2026-03-12": makeCheckIn("2026-03-12"),
    };
    expect(calculateStreak(checkIns, today)).toBe(3);

    const withoutToday = {
      "2026-03-10": makeCheckIn("2026-03-10"),
      "2026-03-11": makeCheckIn("2026-03-11"),
    };
    expect(calculateStreak(withoutToday, today)).toBe(2);
    expect(calculateStreak({}, today)).toBe(0);
  });

  it("resume la semana actual con medias y hábitos", () => {
    const today = new Date(2026, 2, 11, 12);
    const checkIns = {
      "2026-03-09": makeCheckIn("2026-03-09", {
        mood: 5,
        energy: 4,
        sleepHours: 8,
        habits: ["movimiento", "agua"],
      }),
      "2026-03-10": makeCheckIn("2026-03-10", {
        mood: 3,
        energy: 2,
        sleepHours: 6,
        habits: ["agua"],
      }),
      "2026-03-02": makeCheckIn("2026-03-02", { mood: 1 }),
    };
    const summary = getWeekSummary(checkIns, today);
    expect(summary.days).toHaveLength(7);
    expect(summary.count).toBe(2);
    expect(summary.averages).toEqual({ mood: 4, energy: 3, sleepHours: 7 });
    expect(summary.habits.find((h) => h.id === "agua")?.completedDays).toBe(2);
    expect(
      summary.habits.find((h) => h.id === "movimiento")?.completedDays,
    ).toBe(1);
    expect(summary.habits.find((h) => h.id === "descanso")?.completedDays).toBe(
      0,
    );
  });

  it("reserva y cancela plazas actualizando las disponibles", () => {
    const activity = getActivityBySlug("yoga-suave-al-amanecer");
    expect(activity).toBeDefined();
    if (!activity) return;

    let state = createEmptyWellnessState();
    expect(isSlotBooked(state.bookings, activity.slug, "lun-0730")).toBe(false);
    expect(getSpotsLeft(activity, "lun-0730", state.bookings)).toBe(6);

    state = toggleBooking(
      state,
      activity.slug,
      "lun-0730",
      new Date("2026-03-10T09:00:00Z"),
    );
    expect(isSlotBooked(state.bookings, activity.slug, "lun-0730")).toBe(true);
    expect(getSpotsLeft(activity, "lun-0730", state.bookings)).toBe(5);
    expect(state.bookings).toHaveLength(1);

    state = toggleBooking(
      state,
      activity.slug,
      "lun-0730",
      new Date("2026-03-10T09:05:00Z"),
    );
    expect(state.bookings).toHaveLength(0);
    expect(getSpotsLeft(activity, "lun-0730", state.bookings)).toBe(6);
  });

  it("lista reservas válidas, ignora las desconocidas y las ordena por fecha", () => {
    const state = createEmptyWellnessState();
    state.bookings = [
      {
        id: "old",
        activitySlug: "yoga-suave-al-amanecer",
        slotId: "lun-0730",
        createdAt: "2026-03-10T08:00:00.000Z",
      },
      {
        id: "invalid-activity",
        activitySlug: "no-existe",
        slotId: "x",
        createdAt: "2026-03-10T10:00:00.000Z",
      },
      {
        id: "invalid-slot",
        activitySlug: "yoga-suave-al-amanecer",
        slotId: "x",
        createdAt: "2026-03-10T11:00:00.000Z",
      },
      {
        id: "new",
        activitySlug: "respiracion-4-7-8",
        slotId: "lun-1230",
        createdAt: "2026-03-10T09:00:00.000Z",
      },
    ];
    const upcoming = getUpcomingBookings(state);
    expect(upcoming.map((item) => item.booking.id)).toEqual(["new", "old"]);
    expect(getUpcomingBookings(state, 1)).toHaveLength(1);
  });

  it("genera claves locales coherentes para hoy", () => {
    expect(toDateKey(new Date(2026, 2, 10, 23))).toBe("2026-03-10");
  });
});
