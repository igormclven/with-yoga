"use client";

import Link from "next/link";
import { BarChart, Calendar, Checkin, Heartbeat } from "@gympass/yoga-icons";

import { DailyCheckIn } from "@/components/daily-check-in";
import { WeekStrip } from "@/components/week-strip";
import { useWellness } from "@/components/wellness-provider";
import { activities } from "@/lib/activities";
import { formatLongDate, getGreeting, parseDateKey } from "@/lib/dates";
import {
  calculateStreak,
  getUpcomingBookings,
  getWeekSummary,
} from "@/lib/wellness-selectors";
import { Icon } from "@/lib/yoga-components";

function formatAverage(value: number | null): string {
  return value === null ? "—" : `${value.toFixed(1)} h`;
}

export function HomeView() {
  const { ready, todayKey, state } = useWellness();
  const today = todayKey ? parseDateKey(todayKey) : null;
  const week = today ? getWeekSummary(state.checkIns, today) : null;
  const streak = today ? calculateStreak(state.checkIns, today) : 0;
  const nextBooking = getUpcomingBookings(state, 1)[0] ?? null;
  const recommended = activities[0];
  const hasCheckInToday = Boolean(todayKey && state.checkIns[todayKey]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-panel">
            <div className="hero-grid">
              <div>
                <p className="hero-kicker">
                  {ready && today
                    ? `${getGreeting(today)} · ${formatLongDate(today)}`
                    : "Tu espacio de bienestar"}
                </p>
                <h1 className="hero-title">Un momento para volver a ti.</h1>
                <p className="hero-copy">
                  Check-in diario, sesiones guiadas y progreso semanal en una
                  plantilla de bienestar construida con Yoga Design System,
                  Next.js y React.
                </p>
                <div className="hero-actions">
                  <Link href="/actividades" className="button-link">
                    Explorar actividades
                  </Link>
                  <a href="#checkin" className="button-link secondary">
                    Hacer check-in
                  </a>
                </div>
              </div>

              <aside
                className="hero-side stack gap-sm"
                aria-label="Resumen de hoy"
              >
                <div className="row-wrap space-between">
                  <span className="pill">Hoy</span>
                  <span className="small-text muted">
                    {week
                      ? `${week.count} de 7 días con check-in`
                      : "Cargando…"}
                  </span>
                </div>
                <p className="card-title">
                  {hasCheckInToday
                    ? "Ya has registrado cómo llegas al día."
                    : "¿Cómo llegas al día de hoy?"}
                </p>
                <p className="small-text muted">
                  {hasCheckInToday
                    ? "Puedes actualizar tu check-in cuando quieras. Los cambios se guardan en tu navegador."
                    : "Dedica un minuto a tu estado de ánimo, energía, sueño y hábitos."}
                </p>
                {week ? (
                  <div className="mt-xs">
                    <WeekStrip days={week.days} />
                  </div>
                ) : null}
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" aria-label="Resumen personal">
        <div className="container">
          <div className="metric-grid">
            <article className="metric-card">
              <p className="metric-label">
                <span className="icon-badge" aria-hidden="true">
                  <Icon as={Checkin} size="small" fill="currentColor" />
                </span>
                Racha
              </p>
              <p className="metric-value">{ready ? streak : "—"}</p>
              <p className="metric-hint">
                {streak === 1 ? "día consecutivo" : "días consecutivos"}
              </p>
            </article>

            <article className="metric-card">
              <p className="metric-label">
                <span className="icon-badge" aria-hidden="true">
                  <Icon as={BarChart} size="small" fill="currentColor" />
                </span>
                Esta semana
              </p>
              <p className="metric-value">
                {ready && week ? week.count : "—"}
                <span className="small-text muted"> / 7</span>
              </p>
              <p className="metric-hint">check-ins registrados</p>
            </article>

            <article className="metric-card">
              <p className="metric-label">
                <span className="icon-badge" aria-hidden="true">
                  <Icon as={Heartbeat} size="small" fill="currentColor" />
                </span>
                Sueño medio
              </p>
              <p className="metric-value">
                {ready && week ? formatAverage(week.averages.sleepHours) : "—"}
              </p>
              <p className="metric-hint">esta semana</p>
            </article>

            <article className="metric-card">
              <p className="metric-label">
                <span className="icon-badge" aria-hidden="true">
                  <Icon as={Calendar} size="small" fill="currentColor" />
                </span>
                Próxima sesión
              </p>
              <p className="metric-value metric-value-small">
                {ready
                  ? nextBooking
                    ? nextBooking.slot.label
                    : "Sin reservas"
                  : "—"}
              </p>
              <p className="metric-hint">
                {nextBooking
                  ? nextBooking.activity.title
                  : "Explora actividades"}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="section"
        id="checkin"
        aria-label="Check-in diario y progreso"
      >
        <div className="container">
          <div className="home-layout">
            <div>
              <DailyCheckIn />
            </div>

            <aside className="stack gap-md">
              <section
                className="card stack gap-sm"
                aria-labelledby="semana-title"
              >
                <div className="section-header">
                  <div>
                    <h2 id="semana-title" className="card-title">
                      Tu semana
                    </h2>
                    <p className="small-text muted">
                      Un vistazo rápido a tus check-ins.
                    </p>
                  </div>
                  <Link href="/progreso" className="card-link">
                    Ver progreso
                  </Link>
                </div>
                {ready && week ? (
                  <>
                    <WeekStrip days={week.days} />
                    <div className="row-wrap space-between small-text muted">
                      <span>
                        Ánimo medio:{" "}
                        {week.averages.mood !== null
                          ? `${week.averages.mood}/5`
                          : "—"}
                      </span>
                      <span>
                        Energía media:{" "}
                        {week.averages.energy !== null
                          ? `${week.averages.energy}/5`
                          : "—"}
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="small-text muted">Cargando tu semana…</p>
                )}
              </section>

              <section
                className="card-highlight stack gap-sm"
                aria-labelledby="recomendada-title"
              >
                <p className="eyebrow eyebrow-light">Sesión recomendada</p>
                <h2 id="recomendada-title" className="card-title">
                  {recommended.title}
                </h2>
                <p className="small-text">{recommended.summary}</p>
                <div className="row-wrap space-between mt-xs">
                  <span className="small-text">
                    {recommended.durationMin} min · {recommended.slots[0].label}
                  </span>
                  <Link
                    href={`/actividades/${recommended.slug}`}
                    className="button-link secondary"
                  >
                    Ver sesión
                  </Link>
                </div>
              </section>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
