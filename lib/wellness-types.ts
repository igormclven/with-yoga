export const HABITS = [
  { id: "movimiento", label: "Movimiento consciente" },
  { id: "agua", label: "Hidratación" },
  { id: "respiracion", label: "Pausa de respiración" },
  { id: "descanso", label: "Descanso sin pantallas" },
] as const;

export type HabitId = (typeof HABITS)[number]["id"];

export const habitIds: HabitId[] = HABITS.map((habit) => habit.id);

export interface DailyCheckIn {
  date: string;
  mood: number;
  energy: number;
  sleepHours: number;
  habits: HabitId[];
  notes: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  activitySlug: string;
  slotId: string;
  createdAt: string;
}

export interface WellnessState {
  version: 1;
  checkIns: Record<string, DailyCheckIn>;
  bookings: Booking[];
}

export function createEmptyWellnessState(): WellnessState {
  return { version: 1, checkIns: {}, bookings: [] };
}
