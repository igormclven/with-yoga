import { habitIds, type HabitId } from "@/lib/wellness-types";

export interface CheckInDraft {
  mood: number;
  energy: number;
  sleepHours: string;
  habits: HabitId[];
  notes: string;
}

export type CheckInField = "mood" | "energy" | "sleepHours" | "notes";

export type CheckInErrors = Partial<Record<CheckInField, string>>;

export interface ValidatedCheckIn {
  mood: number;
  energy: number;
  sleepHours: number;
  habits: HabitId[];
  notes: string;
}

const NOTES_MAX_LENGTH = 280;

export function parseSleepHours(raw: string): number {
  const normalized = raw.trim().replace(",", ".");
  if (!normalized) {
    return Number.NaN;
  }
  return Number(normalized);
}

export function validateCheckInDraft(draft: CheckInDraft): {
  errors: CheckInErrors;
  value?: ValidatedCheckIn;
} {
  const errors: CheckInErrors = {};

  if (!Number.isInteger(draft.mood) || draft.mood < 1 || draft.mood > 5) {
    errors.mood = "Elige cómo te sientes hoy (de 1 a 5).";
  }

  if (!Number.isInteger(draft.energy) || draft.energy < 1 || draft.energy > 5) {
    errors.energy = "Elige tu nivel de energía (de 1 a 5).";
  }

  const sleepHours = parseSleepHours(draft.sleepHours);
  if (!Number.isFinite(sleepHours)) {
    errors.sleepHours = "Indica cuántas horas has dormido.";
  } else if (sleepHours < 1 || sleepHours > 14) {
    errors.sleepHours = "Indica entre 1 y 14 horas de sueño.";
  }

  const notes = draft.notes.trim();
  if (notes.length > NOTES_MAX_LENGTH) {
    errors.notes = `El diario admite como máximo ${NOTES_MAX_LENGTH} caracteres.`;
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    errors,
    value: {
      mood: draft.mood,
      energy: draft.energy,
      sleepHours: Math.round(sleepHours * 10) / 10,
      habits: draft.habits.filter((habit) => habitIds.includes(habit)),
      notes,
    },
  };
}

export { NOTES_MAX_LENGTH };
