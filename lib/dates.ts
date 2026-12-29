export interface WeekDay {
  key: string;
  date: Date;
  weekdayShort: string;
  dayNumber: string;
  isToday: boolean;
}

const weekdayShortFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "short",
});

const longDateFormatter = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const shortDateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
});

export function toDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function startOfWeek(date: Date): Date {
  const dayOfWeek = (date.getDay() + 6) % 7;
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  start.setDate(start.getDate() - dayOfWeek);
  return start;
}

export function getWeekDays(today: Date = new Date()): WeekDay[] {
  const start = startOfWeek(today);
  const todayKey = toDateKey(today);

  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    const key = toDateKey(date);
    return {
      key,
      date,
      weekdayShort: weekdayShortFormatter
        .format(date)
        .replace(".", "")
        .toLowerCase(),
      dayNumber: String(date.getDate()),
      isToday: key === todayKey,
    };
  });
}

export function formatLongDate(date: Date): string {
  const formatted = longDateFormatter.format(date);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date).replace(".", "");
}

export function getGreeting(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) {
    return "Buenos días";
  }
  if (hour < 20) {
    return "Buenas tardes";
  }
  return "Buenas noches";
}
