import { describe, expect, it } from "vitest";

import {
  WELLNESS_STORAGE_KEY,
  clearWellnessState,
  loadWellnessState,
  sanitizeWellnessState,
  saveWellnessState,
} from "@/lib/wellness-storage";
import {
  createEmptyWellnessState,
  type WellnessState,
} from "@/lib/wellness-types";

function createMemoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    removeItem: (key: string) => {
      data.delete(key);
    },
    dump: () => Object.fromEntries(data),
  };
}

const validCheckIn = {
  date: "2026-03-10",
  mood: 4,
  energy: 3,
  sleepHours: 7.5,
  habits: ["movimiento", "agua"] as const,
  notes: "Bien",
  updatedAt: "2026-03-10T08:00:00.000Z",
};

describe("almacenamiento del bienestar", () => {
  it("sanea un estado válido y descarta claves y valores inválidos", () => {
    const sanitized = sanitizeWellnessState({
      version: 99,
      checkIns: {
        "2026-03-10": validCheckIn,
        "2026-02-31": { ...validCheckIn, date: "2026-02-31" },
        "2026-03-11": { ...validCheckIn, date: "2026-03-12" },
        "2026-03-12": { ...validCheckIn, date: "2026-03-12", mood: 9 },
        otra: validCheckIn,
      },
      bookings: [
        {
          id: "b1",
          activitySlug: "yoga-suave-al-amanecer",
          slotId: "lun-0730",
          createdAt: "2026-03-10T09:00:00.000Z",
        },
        { id: "b1", activitySlug: "x", slotId: "y", createdAt: "" },
        { id: "b2", activitySlug: 3, slotId: "y" },
      ],
    });

    expect(sanitized.version).toBe(1);
    expect(Object.keys(sanitized.checkIns)).toEqual(["2026-03-10"]);
    expect(sanitized.checkIns["2026-03-10"].habits).toEqual([
      "movimiento",
      "agua",
    ]);
    expect(sanitized.bookings).toHaveLength(1);
    expect(sanitized.bookings[0].id).toBe("b1");
  });

  it("filtra hábitos desconocidos y deduplica", () => {
    const sanitized = sanitizeWellnessState({
      checkIns: {
        "2026-03-10": {
          ...validCheckIn,
          habits: ["agua", "agua", "inventado", 5],
        },
      },
    });
    expect(sanitized.checkIns["2026-03-10"].habits).toEqual(["agua"]);
  });

  it("devuelve un estado vacío si el JSON está corrupto o no hay datos", () => {
    const storage = createMemoryStorage();
    storage.setItem(WELLNESS_STORAGE_KEY, "{no es json");
    expect(loadWellnessState(storage)).toEqual(createEmptyWellnessState());
    expect(loadWellnessState(createMemoryStorage())).toEqual(
      createEmptyWellnessState(),
    );
  });

  it("guarda, carga y limpia el estado", () => {
    const storage = createMemoryStorage();
    const state: WellnessState = {
      version: 1,
      checkIns: {
        "2026-03-10": { ...validCheckIn, habits: [...validCheckIn.habits] },
      },
      bookings: [
        {
          id: "b1",
          activitySlug: "yoga-suave-al-amanecer",
          slotId: "lun-0730",
          createdAt: "2026-03-10T09:00:00.000Z",
        },
      ],
    };
    saveWellnessState(state, storage);
    expect(loadWellnessState(storage)).toEqual(state);
    clearWellnessState(storage);
    expect(loadWellnessState(storage)).toEqual(createEmptyWellnessState());
  });

  it("tolera un almacenamiento que lanza errores", () => {
    const storage = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("lleno");
      },
      removeItem: () => {
        throw new Error("bloqueado");
      },
    };
    expect(loadWellnessState(storage)).toEqual(createEmptyWellnessState());
    expect(() =>
      saveWellnessState(createEmptyWellnessState(), storage),
    ).not.toThrow();
    expect(() => clearWellnessState(storage)).not.toThrow();
  });
});
