import type { Metadata } from "next";

import { ShowcaseView } from "./showcase-view";

export const metadata: Metadata = {
  title: "Componentes",
  description:
    "Catálogo interactivo de componentes estables de Yoga Design System: formularios, datos, feedback, navegación, overlays y tokens de tema.",
  alternates: {
    canonical: "/componentes",
  },
};

export default function ComponentsPage() {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <p className="eyebrow">Componentes</p>
          <h1 className="page-title page-title-small">
            Yoga Design System en acción.
          </h1>
          <p className="lead">
            Una selección amplia de componentes web de Yoga con estados reales,
            notas de accesibilidad y ejemplos listos para copiar. Todo está
            probado con React 19 y styled-components 4.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <ShowcaseView />
        </div>
      </section>
    </>
  );
}
