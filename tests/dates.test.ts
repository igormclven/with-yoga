import { describe, expect, it } from "vitest";

import {
  addDays,
  formatLongDate,
  getGreeting,
  getWeekDays,
  parseDateKey,
  startOfWeek,
  toDateKey,
} from "@/lib/dates";

describe("utilidades de fechas", () => {
  it("convierte fechas locales a claves YYYY-MM-DD sin desfase UTC", () => {
    const date = new Date(2026, 2, 9, 23, 30);
    expect(toDateKey(date)).toBe("2026-03-09");
    expect(toDateKey(parseDateKey("2026-03-09"))).toBe("2026-03-09");
  });

  it("calcula el inicio de semana en lunes y genera siete días", () => {
    const wednesday = new Date(2026, 2, 11, 10);
    expect(toDateKey(startOfWeek(wednesday))).toBe("2026-03-09");

    const days = getWeekDays(wednesday);
    expect(days).toHaveLength(7);
    expect(days[0].key).toBe("2026-03-09");
    expect(days[0].weekdayShort).toBe("lun");
    expect(days[2].isToday).toBe(true);
    expect(days[6].key).toBe("2026-03-15");
  });

  it("suma y resta días respetando cambios de mes", () => {
    const date = new Date(2026, 1, 27, 12);
    expect(toDateKey(addDays(date, 2))).toBe("2026-03-01");
    expect(toDateKey(addDays(date, -1))).toBe("2026-02-26");
  });

  it("formatea la fecha larga en español con mayúscula inicial", () => {
    expect(formatLongDate(new Date(2026, 11, 29, 10))).toBe(
      "Martes, 29 de diciembre",
    );
  });

  it("devuelve un saludo según la hora", () => {
    expect(getGreeting(new Date(2026, 0, 1, 8))).toBe("Buenos días");
    expect(getGreeting(new Date(2026, 0, 1, 15))).toBe("Buenas tardes");
    expect(getGreeting(new Date(2026, 0, 1, 22))).toBe("Buenas noches");
  });
});
