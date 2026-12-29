"use client";

import Link from "next/link";
import { useState } from "react";

import { ActivityCard } from "@/components/activity-card";
import { useWellness } from "@/components/wellness-provider";
import {
  activities,
  categoryLabels,
  levelLabels,
  type Activity,
} from "@/lib/activities";
import { Button, Dialog, Snackbar, Tag } from "@/lib/yoga-components";
import { getSpotsLeft, isSlotBooked } from "@/lib/wellness-selectors";

export function ActivityDetailView({ activity }: { activity: Activity }) {
  const { ready, state, toggleBooking } = useWellness();
  const [pendingSlotId, setPendingSlotId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const pendingSlot = activity.slots.find((slot) => slot.id === pendingSlotId);
  const related = activities
    .filter((item) => item.slug !== activity.slug)
    .slice(0, 3);

  function requestBooking(slotId: string) {
    setPendingSlotId(slotId);
  }

  function confirmBooking() {
    if (!pendingSlotId) {
      return;
    }
    toggleBooking(activity.slug, pendingSlotId);
    setPendingSlotId(null);
    setFeedback("Reserva confirmada. Ya está guardada en tu navegador.");
  }

  function cancelBooking(slotId: string) {
    const slot = activity.slots.find((item) => item.id === slotId);
    toggleBooking(activity.slug, slotId);
    setFeedback(
      slot ? `Reserva cancelada para ${slot.label}.` : "Reserva cancelada.",
    );
  }

  return (
    <>
      <section
        className={`page-hero page-hero-compact accent-${activity.color}`}
      >
        <div className="container">
          <Link href="/actividades" className="card-link">
            ← Volver a actividades
          </Link>

          <div className="row-wrap mt-md">
            <span className="pill">{categoryLabels[activity.category]}</span>
            <span className="pill pill-soft">
              {levelLabels[activity.level]}
            </span>
          </div>
          <h1 className="page-title page-title-small mt-xs">
            {activity.title}
          </h1>
          <p className="lead">{activity.summary}</p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container activity-detail-layout">
          <div className="stack gap-md">
            <section
              className="card stack gap-sm"
              aria-labelledby="sobre-title"
            >
              <h2 id="sobre-title" className="section-title">
                Sobre la sesión
              </h2>
              <p className="muted">{activity.description}</p>
              <div className="row-wrap">
                <Tag variant="informative">{activity.durationMin} min</Tag>
                <Tag variant="success">{categoryLabels[activity.category]}</Tag>
                <Tag variant="attention">{levelLabels[activity.level]}</Tag>
              </div>
            </section>

            <section
              className="card stack gap-sm"
              aria-labelledby="beneficios-title"
            >
              <h2 id="beneficios-title" className="section-title">
                Lo que te llevas
              </h2>
              <ul className="benefit-list">
                {activity.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="card stack gap-sm" aria-labelledby="horarios-title">
            <div>
              <h2 id="horarios-title" className="section-title">
                Horarios disponibles
              </h2>
              <p className="small-text muted">
                Reserva de demostración: no se envía ningún dato fuera de este
                navegador.
              </p>
            </div>

            <div className="slot-list">
              {activity.slots.map((slot) => {
                const booked = isSlotBooked(
                  state.bookings,
                  activity.slug,
                  slot.id,
                );
                const spotsLeft = getSpotsLeft(
                  activity,
                  slot.id,
                  state.bookings,
                );

                return (
                  <div
                    key={slot.id}
                    className={booked ? "slot-row is-booked" : "slot-row"}
                  >
                    <div className="slot-info">
                      <span className="slot-time">{slot.label}</span>
                      <span className="slot-meta">
                        {slot.instructor} ·{" "}
                        {booked
                          ? "Tu plaza está reservada"
                          : `${spotsLeft} ${
                              spotsLeft === 1 ? "plaza libre" : "plazas libres"
                            }`}
                      </span>
                    </div>
                    {booked ? (
                      <div className="row-wrap">
                        <span className="pill">Reservada</span>
                        <Button
                          secondary
                          small
                          onClick={() => cancelBooking(slot.id)}
                        >
                          Cancelar
                        </Button>
                      </div>
                    ) : (
                      <Button
                        small
                        disabled={!ready || spotsLeft === 0}
                        onClick={() => requestBooking(slot.id)}
                      >
                        Reservar plaza
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>

            {!ready ? (
              <p className="small-text muted" role="status">
                Cargando tus reservas locales…
              </p>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="otras-title">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 id="otras-title" className="section-title">
                También te puede gustar
              </h2>
              <p className="section-subtitle">
                Otras sesiones para completar tu semana.
              </p>
            </div>
            <Link href="/actividades" className="card-link">
              Ver todas
            </Link>
          </div>
          <div className="activity-grid">
            {related.map((item) => (
              <ActivityCard key={item.slug} activity={item} />
            ))}
          </div>
        </div>
      </section>

      {pendingSlotId ? (
        <Dialog
          isOpen
          onClose={() => setPendingSlotId(null)}
          closeLabel="Cerrar confirmación de reserva"
          aria-labelledby="booking-dialog-title"
          aria-describedby="booking-dialog-description"
        >
          <Dialog.Header id="booking-dialog-title">
            Confirmar reserva
          </Dialog.Header>
          <Dialog.Content id="booking-dialog-description">
            ¿Reservamos <strong>{activity.title}</strong>
            {pendingSlot ? (
              <>
                {" "}
                el <strong>{pendingSlot.label}</strong> con{" "}
                {pendingSlot.instructor}?
              </>
            ) : null}
          </Dialog.Content>
          <Dialog.Footer>
            <Button secondary onClick={() => setPendingSlotId(null)}>
              Cancelar
            </Button>
            <Button onClick={confirmBooking}>Confirmar reserva</Button>
          </Dialog.Footer>
        </Dialog>
      ) : null}

      <Snackbar
        open={Boolean(feedback)}
        message={feedback ?? ""}
        onClose={() => setFeedback(null)}
        ariaLabelClose="Cerrar aviso"
      />
    </>
  );
}
