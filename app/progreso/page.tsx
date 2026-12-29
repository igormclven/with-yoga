import type { Metadata } from "next";

import { ProgressView } from "./progress-view";

export const metadata: Metadata = {
  title: "Progreso",
  description:
    "Consulta tu racha, tus medias semanales, tus hábitos y el historial de check-ins guardados en este navegador.",
  alternates: {
    canonical: "/progreso",
  },
};

export default function ProgressPage() {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <p className="eyebrow">Progreso</p>
          <h1 className="page-title page-title-small">
            Pequeños pasos, semana a semana.
          </h1>
          <p className="lead">
            Tu resumen de bienestar se calcula en el navegador a partir de los
            check-ins y reservas de demo. Nada sale de este dispositivo.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <ProgressView />
        </div>
      </section>
    </>
  );
}
