"use client";

import type { CheckInDay } from "@/lib/wellness-selectors";

export function WeekStrip({
  days,
  showWeekday = true,
}: {
  days: CheckInDay[];
  showWeekday?: boolean;
}) {
  return (
    <div className="week-grid">
      {days.map((day) => (
        <div
          key={day.key}
          className={day.isToday ? "day-cell is-today" : "day-cell"}
        >
          {showWeekday ? (
            <span className="day-weekday">{day.weekdayShort}</span>
          ) : null}
          <span className="day-number">{day.dayNumber}</span>
          <span
            className={day.checkIn ? "day-dot is-filled" : "day-dot"}
            aria-hidden="true"
          />
          <span className="sr-only">
            {day.checkIn
              ? `Día ${day.dayNumber}: check-in completado`
              : `Día ${day.dayNumber}: sin check-in`}
          </span>
        </div>
      ))}
    </div>
  );
}
