"use client";

import Link from "next/link";
import { useState } from "react";

import { WeekStrip } from "@/components/week-strip";
import { useWellness } from "@/components/wellness-provider";
import { formatLongDate, parseDateKey } from "@/lib/dates";
import { Button, Dialog, Progress, Snackbar, Tag } from "@/lib/yoga-components";
import { HABITS } from "@/lib/wellness-types";
import {
  calculateStreak,
  getUpcomingBookings,
  getWeekSummary,
} from "@/lib/wellness-selectors";

function formatMetric(value: number | null, suffix = ""): string {
  return value === null ? "—" : `${value}${suffix}`;
}

export function ProgressView() {
  const { ready, todayKey, state, resetDemo } = useWellness();
  const [resetOpen, setResetOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!ready || !todayKey) {
    return (
      <div className="card">
        <p className="muted" role="status">
          Cargando tu progreso local…
        </p>
      </div>
    );
  }

  const today = parseDateKey(todayKey);
  const week = getWeekSummary(state.checkIns, today);
  const streak = calculateStreak(state.checkIns, today);
  const bookings = getUpcomingBookings(state);
  const recentCheckIns = Object.values(state.checkIns)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  function confirmReset() {
    resetDemo();
    setResetOpen(false);
    setFeedback("Datos de demo restablecidos. Puedes empezar de nuevo.");
  }

  return (
    <div className="stack gap-lg">
      <div className="metric-grid">
        <article className="metric-card">
          <p className="metric-label">Racha</p>
          <p className="metric-value">{streak}</p>
          <p className="metric-hint">
            {streak === 1 ? "día consecutivo" : "días consecutivos"}
          </p>
        </article>
        <article className="metric-card">
          <p className="metric-label">Check-ins</p>
          <p className="metric-value">{week.count} / 7</p>
          <p className="metric-hint">esta semana</p>
        </article>
        <article className="metric-card">
          <p className="metric-label">Ánimo medio</p>
          <p className="metric-value">
            {formatMetric(week.averages.mood, "/5")}
          </p>
          <p className="metric-hint">esta semana</p>
        </article>
        <article className="metric-card">
          <p className="metric-label">Energía media</p>
          <p className="metric-value">
            {formatMetric(week.averages.energy, "/5")}
          </p>
          <p className="metric-hint">esta semana</p>
        </article>
      </div>

      <div className="progress-layout">
        <section
          className="card stack gap-sm"
          aria-labelledby="semana-progreso-title"
        >
          <div className="section-header">
            <div>
              <h2 id="semana-progreso-title" className="section-title">
                Esta semana
              </h2>
              <p className="section-subtitle">
                Check-ins completados de lunes a domingo.
              </p>
            </div>
            <span className="pill">{week.count} de 7</span>
          </div>
          <WeekStrip days={week.days} />
          <div className="row-wrap space-between small-text muted mt-xs">
            <span>
              Sueño medio: {formatMetric(week.averages.sleepHours, " h")}
            </span>
            <span>Días registrados: {week.count} de 7</span>
          </div>
        </section>

        <section className="card stack gap-sm" aria-labelledby="habitos-title">
          <div>
            <h2 id="habitos-title" className="section-title">
              Hábitos de la semana
            </h2>
            <p className="section-subtitle">
              Cuántos días marcaste cada hábito en tus check-ins.
            </p>
          </div>
          <div className="stack gap-sm">
            {week.habits.map((habit) => (
              <div key={habit.id} className="habit-row">
                <div className="habit-row-top">
                  <span>{habit.label}</span>
                  <span className="muted">{habit.completedDays} de 7 días</span>
                </div>
                <Progress
                  value={habit.completedDays}
                  max={7}
                  variant="hope"
                  role="group"
                  aria-label={`${habit.label}: ${habit.completedDays} de 7 días`}
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="progress-layout">
        <section className="card stack gap-sm" aria-labelledby="diario-title">
          <div className="section-header">
            <div>
              <h2 id="diario-title" className="section-title">
                Diario reciente
              </h2>
              <p className="section-subtitle">
                Tus últimos check-ins guardados en este navegador.
              </p>
            </div>
            <Link href="/#checkin" className="card-link">
              Hacer check-in
            </Link>
          </div>

          {recentCheckIns.length === 0 ? (
            <div className="empty-state stack gap-xs">
              <p className="strong">Aún no hay check-ins.</p>
              <p className="small-text">
                Vuelve al panel y registra cómo llegas hoy para empezar tu
                historial.
              </p>
            </div>
          ) : (
            <div className="stack gap-sm">
              {recentCheckIns.map((entry) => (
                <article key={entry.date} className="diary-entry stack gap-xs">
                  <div className="row-wrap space-between">
                    <h3 className="card-title">
                      {formatLongDate(parseDateKey(entry.date))}
                    </h3>
                    <span className="small-text muted">
                      Ánimo {entry.mood}/5 · Energía {entry.energy}/5 ·{" "}
                      {String(entry.sleepHours).replace(".", ",")} h
                    </span>
                  </div>
                  {entry.habits.length > 0 ? (
                    <div className="row-wrap">
                      {entry.habits.map((habitId) => {
                        const habit = HABITS.find(
                          (item) => item.id === habitId,
                        );
                        return habit ? (
                          <Tag key={habitId} variant="informative" small>
                            {habit.label}
                          </Tag>
                        ) : null;
                      })}
                    </div>
                  ) : null}
                  {entry.notes ? (
                    <p className="small-text muted">“{entry.notes}”</p>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="stack gap-md">
          <section
            className="card stack gap-sm"
            aria-labelledby="reservas-progreso-title"
          >
            <h2 id="reservas-progreso-title" className="section-title">
              Reservas guardadas
            </h2>
            {bookings.length === 0 ? (
              <p className="small-text muted">
                Todavía no tienes sesiones reservadas.{" "}
                <Link href="/actividades" className="card-link">
                  Explorar actividades
                </Link>
              </p>
            ) : (
              <ul className="booking-list">
                {bookings.map(({ booking, activity, slot }) => (
                  <li key={booking.id}>
                    <span className="strong">{activity.title}</span>
                    <span className="small-text muted">
                      {slot.label} · {slot.instructor}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section
            className="callout callout-warm stack gap-xs"
            aria-labelledby="reset-title"
          >
            <h2 id="reset-title" className="card-title">
              Datos de demostración
            </h2>
            <p className="small-text">
              Esta plantilla no tiene backend: todo se guarda en localStorage.
              Puedes borrar el check-in, los hábitos y las reservas cuando
              quieras.
            </p>
            <div>
              <Button secondary small onClick={() => setResetOpen(true)}>
                Restablecer datos de demo
              </Button>
            </div>
          </section>
        </aside>
      </div>

      {resetOpen ? (
        <Dialog
          isOpen
          onClose={() => setResetOpen(false)}
          closeLabel="Cerrar confirmación de restablecimiento"
          aria-labelledby="reset-dialog-title"
          aria-describedby="reset-dialog-description"
        >
          <Dialog.Header id="reset-dialog-title">
            ¿Restablecer los datos?
          </Dialog.Header>
          <Dialog.Content id="reset-dialog-description">
            Se borrarán los check-ins, hábitos y reservas guardados en este
            navegador. Esta acción no se puede deshacer.
          </Dialog.Content>
          <Dialog.Footer>
            <Button secondary onClick={() => setResetOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmReset}>Sí, restablecer</Button>
          </Dialog.Footer>
        </Dialog>
      ) : null}

      <Snackbar
        open={Boolean(feedback)}
        message={feedback ?? ""}
        onClose={() => setFeedback(null)}
        ariaLabelClose="Cerrar aviso"
      />
    </div>
  );
}
