import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container stack gap-sm" style={{ alignItems: "center" }}>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <p className="eyebrow">Página no encontrada</p>
        <h1 className="page-title page-title-small">
          Respira hondo: esta página no existe.
        </h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          Puede que el enlace haya cambiado o que la actividad ya no esté
          disponible. Vuelve al panel para seguir explorando.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="button-link">
            Volver al panel
          </Link>
          <Link href="/actividades" className="button-link secondary">
            Ver actividades
          </Link>
        </div>
      </div>
    </section>
  );
}
