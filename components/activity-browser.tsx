"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ActivityCard } from "@/components/activity-card";
import { useWellness } from "@/components/wellness-provider";
import {
  activities,
  activityCategories,
  categoryLabels,
  levelLabels,
  type ActivityCategory,
  type ActivityLevel,
} from "@/lib/activities";
import { Button, Chips } from "@/lib/yoga-components";
import { getUpcomingBookings } from "@/lib/wellness-selectors";

type CategoryFilter = "todas" | ActivityCategory;
type LevelFilter = "cualquiera" | ActivityLevel;

export function ActivityBrowser() {
  const { ready, state, toggleBooking } = useWellness();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("todas");
  const [level, setLevel] = useState<LevelFilter>("cualquiera");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return activities.filter((activity) => {
      const matchesCategory =
        category === "todas" || activity.category === category;
      const matchesLevel = level === "cualquiera" || activity.level === level;
      const matchesQuery =
        !normalizedQuery ||
        activity.title.toLowerCase().includes(normalizedQuery) ||
        activity.summary.toLowerCase().includes(normalizedQuery) ||
        activity.slots.some((slot) =>
          slot.instructor.toLowerCase().includes(normalizedQuery),
        );
      return matchesCategory && matchesLevel && matchesQuery;
    });
  }, [query, category, level]);

  const bookings = getUpcomingBookings(state);
  const hasFilters =
    query.trim() !== "" || category !== "todas" || level !== "cualquiera";

  function clearFilters() {
    setQuery("");
    setCategory("todas");
    setLevel("cualquiera");
  }

  return (
    <div className="stack gap-lg">
      <section aria-labelledby="mis-reservas-title">
        <div className="section-header">
          <div>
            <h2 id="mis-reservas-title" className="section-title">
              Mis reservas
            </h2>
            <p className="section-subtitle">
              {bookings.length > 0
                ? "Tus próximas sesiones guardadas en este navegador."
                : "Cuando reserves una sesión aparecerá aquí."}
            </p>
          </div>
        </div>

        {bookings.length > 0 ? (
          <div className="grid-2">
            {bookings.map(({ booking, activity, slot }) => (
              <article
                key={booking.id}
                className={`card accent-${activity.color} stack gap-xs`}
              >
                <div className="row-wrap space-between">
                  <span className="pill">
                    {categoryLabels[activity.category]}
                  </span>
                  <span className="small-text muted">{slot.label}</span>
                </div>
                <h3 className="card-title">{activity.title}</h3>
                <p className="small-text muted">
                  {slot.instructor} · {activity.durationMin} min
                </p>
                <div className="row-wrap space-between mt-xs">
                  <Link
                    href={`/actividades/${activity.slug}`}
                    className="card-link"
                  >
                    Ver actividad
                  </Link>
                  <Button
                    secondary
                    small
                    onClick={() => toggleBooking(activity.slug, slot.id)}
                  >
                    Cancelar reserva
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card-highlight row-wrap space-between">
            <div>
              <p className="strong">Tu semana empieza con una pausa.</p>
              <p className="small-text">
                Elige una sesión que te apetezca y reserva una plaza de demo.
              </p>
            </div>
            <Link
              href="#catalogo-actividades"
              className="button-link secondary"
            >
              Explorar sesiones
            </Link>
          </div>
        )}
      </section>

      <section id="catalogo-actividades" aria-labelledby="catalogo-title">
        <div className="section-header">
          <div>
            <h2 id="catalogo-title" className="section-title">
              Catálogo de actividades
            </h2>
            <p className="section-subtitle">
              Sesiones breves de yoga, movilidad, respiración, fuerza y
              meditación.
            </p>
          </div>
        </div>

        <div className="filters">
          <div className="filters-row">
            <div>
              <label htmlFor="activity-search" className="search-label">
                Buscar por actividad o instructor
              </label>
              <input
                id="activity-search"
                type="search"
                className="search-input"
                placeholder="Por ejemplo: dormir, Marta, fuerza…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="activity-level" className="search-label">
                Nivel
              </label>
              <select
                id="activity-level"
                className="search-input"
                value={level}
                onChange={(event) =>
                  setLevel(event.target.value as LevelFilter)
                }
              >
                <option value="cualquiera">Cualquier nivel</option>
                <option value="principiante">{levelLabels.principiante}</option>
                <option value="intermedio">{levelLabels.intermedio}</option>
                <option value="todos">{levelLabels.todos}</option>
              </select>
            </div>
          </div>

          <div>
            <span className="search-label" id="activity-category-label">
              Categoría
            </span>
            <div
              className="filters-chips"
              role="group"
              aria-labelledby="activity-category-label"
            >
              <Chips
                selected={category === "todas"}
                onToggle={() => setCategory("todas")}
                aria-pressed={category === "todas"}
              >
                Todas
              </Chips>
              {activityCategories.map((item) => (
                <Chips
                  key={item}
                  selected={category === item}
                  onToggle={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {categoryLabels[item]}
                </Chips>
              ))}
            </div>
          </div>
        </div>

        <div className="row-wrap space-between mb-sm">
          <p className="small-text muted" role="status">
            {filtered.length === activities.length
              ? `${activities.length} actividades disponibles`
              : `${filtered.length} de ${activities.length} actividades`}
          </p>
          {hasFilters ? (
            <button type="button" className="card-link" onClick={clearFilters}>
              Limpiar filtros
            </button>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <div className="activity-grid">
            {filtered.map((activity) => (
              <ActivityCard key={activity.slug} activity={activity} />
            ))}
          </div>
        ) : (
          <div className="empty-state stack gap-sm">
            <p className="strong">No hay sesiones con esos filtros.</p>
            <p className="small-text">
              Prueba otra categoría o limpia la búsqueda para ver todas las
              actividades.
            </p>
            <div>
              <Button secondary small onClick={clearFilters}>
                Limpiar filtros
              </Button>
            </div>
          </div>
        )}

        {!ready ? (
          <p className="small-text muted mt-sm" role="status">
            Cargando tus reservas locales…
          </p>
        ) : null}
      </section>
    </div>
  );
}
