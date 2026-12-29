import { describe, expect, it } from "vitest";

import {
  parseSleepHours,
  validateCheckInDraft,
  type CheckInDraft,
} from "@/lib/wellness-validation";

const validDraft: CheckInDraft = {
  mood: 4,
  energy: 3,
  sleepHours: "7,5",
  habits: ["movimiento", "agua"],
  notes: "  Me siento bien  ",
};

describe("validación del check-in", () => {
  it("interpreta horas con coma o punto", () => {
    expect(parseSleepHours("7,5")).toBe(7.5);
    expect(parseSleepHours(" 8 ")).toBe(8);
    expect(Number.isNaN(parseSleepHours(""))).toBe(true);
    expect(Number.isNaN(parseSleepHours("abc"))).toBe(true);
  });

  it("acepta un borrador válido y normaliza los valores", () => {
    const result = validateCheckInDraft(validDraft);
    expect(result.errors).toEqual({});
    expect(result.value).toEqual({
      mood: 4,
      energy: 3,
      sleepHours: 7.5,
      habits: ["movimiento", "agua"],
      notes: "Me siento bien",
    });
  });

  it("rechaza sueño vacío, fuera de rango o no numérico", () => {
    for (const sleepHours of ["", "0", "15", "mucho"]) {
      const result = validateCheckInDraft({ ...validDraft, sleepHours });
      expect(result.errors.sleepHours).toBeTruthy();
      expect(result.value).toBeUndefined();
    }
  });

  it("rechaza ánimo o energía fuera de 1 a 5", () => {
    const result = validateCheckInDraft({
      ...validDraft,
      mood: 0,
      energy: 6,
    });
    expect(result.errors.mood).toContain("cómo te sientes");
    expect(result.errors.energy).toContain("nivel de energía");
  });

  it("limita las notas a 280 caracteres", () => {
    const result = validateCheckInDraft({
      ...validDraft,
      notes: "a".repeat(281),
    });
    expect(result.errors.notes).toContain("280");
  });
});
