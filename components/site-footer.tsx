import Link from "next/link";

import { navigationItems } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-title">Bienestar Yoga</p>
          <p className="footer-copy">
            Plantilla base de bienestar con Yoga Design System, Next.js App
            Router y React. Datos de demo guardados solo en tu navegador.
          </p>
        </div>

        <div>
          <p className="footer-heading">Explorar</p>
          <ul className="footer-links">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-heading">Recursos</p>
          <ul className="footer-links">
            <li>
              <a
                href="https://gympass.github.io/yoga/"
                target="_blank"
                rel="noreferrer"
              >
                Documentación de Yoga
              </a>
            </li>
            <li>
              <a
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noreferrer"
              >
                Documentación de Next.js
              </a>
            </li>
            <li>
              <Link href="/guia#compatibilidad">Notas de compatibilidad</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Bienestar Yoga · Licencia MIT</p>
        <p>Hecho con Yoga Design System y Next.js</p>
      </div>
    </footer>
  );
}
