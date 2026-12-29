import type { Metadata } from "next";

import { ActivityBrowser } from "@/components/activity-browser";

export const metadata: Metadata = {
  title: "Actividades",
  description:
    "Explora sesiones breves de yoga, movilidad, respiración, fuerza y meditación, y guarda tus reservas de demo.",
  alternates: {
    canonical: "/actividades",
  },
};

export default function ActivitiesPage() {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <p className="eyebrow">Actividades</p>
          <h1 className="page-title page-title-small">
            Encuentra tu próxima pausa.
          </h1>
          <p className="lead">
            Sesiones cortas para moverte, respirar y bajar el ritmo. Filtra por
            categoría o nivel y reserva una plaza: todo se guarda en tu
            navegador.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <ActivityBrowser />
        </div>
      </section>
    </>
  );
}
