import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guía de inicio",
  description:
    "Cómo instalar, personalizar, probar y desplegar la plantilla Bienestar Yoga con Next.js App Router, React 19 y Yoga Design System.",
  alternates: {
    canonical: "/guia",
  },
};

export default function GuidePage() {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <p className="eyebrow">Guía de inicio</p>
          <h1 className="page-title page-title-small">
            De la plantilla a tu propio proyecto.
          </h1>
          <p className="lead">
            Instalación, arquitectura, tema, compatibilidad de Yoga con React 19
            y despliegue en Vercel. Todo lo necesario para adaptar esta base sin
            perder el rumbo.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="prose">
            <h2>Qué incluye esta plantilla</h2>
            <ul>
              <li>
                Mini app de bienestar con panel, check-in diario, catálogo de
                actividades, detalle y reservas locales.
              </li>
              <li>
                Página de progreso con racha, medias semanales, hábitos e
                historial de check-ins.
              </li>
              <li>
                Catálogo interactivo de más de 25 componentes estables de Yoga.
              </li>
              <li>
                Tema propio creado con <code>createTheme</code>, tokens de Yoga
                y estilos globales ligeros.
              </li>
              <li>
                Metadatos, canonical, Open Graph, sitemap, robots, 404 y enlace
                de salto.
              </li>
              <li>
                Vitest + Testing Library, Playwright, axe-core, ESLint 10,
                Prettier y TypeScript estricto.
              </li>
            </ul>

            <h2>Requisitos y puesta en marcha</h2>
            <p>
              El proyecto usa Node <strong>26 LTS</strong> (también está en{" "}
              <code>.nvmrc</code>) y npm. Las versiones de producción están
              fijadas de forma exacta en <code>package.json</code> y{" "}
              <code>package-lock.json</code>.
            </p>
            <pre tabIndex={0}>
              <code>{`nvm use
npm install
npm run dev
# http://localhost:3000`}</code>
            </pre>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Script</th>
                    <th>Qué hace</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <code>npm run dev</code>
                    </td>
                    <td>Arranca Next.js en desarrollo con Turbopack.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm run build</code>
                    </td>
                    <td>Compila la app para producción.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm run start</code>
                    </td>
                    <td>Sirve el build de producción.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm run lint</code>
                    </td>
                    <td>Ejecuta ESLint 10 con la configuración de Next.js.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm run typecheck</code>
                    </td>
                    <td>Genera tipos de Next y ejecuta TypeScript estricto.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm test</code>
                    </td>
                    <td>Pruebas unitarias con Vitest y Testing Library.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm run test:e2e</code>
                    </td>
                    <td>Pruebas end-to-end y accesibilidad con Playwright.</td>
                  </tr>
                  <tr>
                    <td>
                      <code>npm run check</code>
                    </td>
                    <td>
                      Formato, lint, tipos, tests unitarios y build de
                      producción.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Estructura del proyecto</h2>
            <pre tabIndex={0}>
              <code>{`app/
  layout.tsx                 # metadatos, providers, cabecera y pie
  page.tsx + home-view.tsx   # panel con check-in y resumen
  actividades/               # catálogo y detalle dinámico
  progreso/                  # racha, hábitos, diario y reset
  componentes/               # catálogo interactivo de Yoga
  guia/                      # esta guía
  sitemap.ts, robots.ts      # SEO
components/
  styled-components-registry.tsx
  yoga-provider.tsx
  wellness-provider.tsx
  daily-check-in.tsx
  activity-card.tsx, activity-browser.tsx
  site-header.tsx, site-footer.tsx
lib/
  activities.ts              # datos de ejemplo
  wellness-*.ts              # estado, almacenamiento, selectores y validación
  theme.ts                   # tema de Yoga con createTheme
  yoga-components.ts         # adaptador de tipos de Yoga
tests/                       # Vitest + Testing Library
e2e/                         # Playwright + axe-core`}</code>
            </pre>

            <h2>Cómo se integra Yoga en App Router</h2>
            <p>
              Yoga 7 es una librería de componentes cliente basada en contextos
              de React y <code>styled-components</code>. En App Router, las
              páginas son Server Components y delegan la UI interactiva en
              vistas cliente (<code>home-view.tsx</code>,{" "}
              <code>showcase-view.tsx</code>, etc.). Así se conservan los
              metadatos en el servidor y los componentes de Yoga se renderizan
              en el límite cliente.
            </p>
            <p>
              El registro <code>StyledComponentsRegistry</code> crea un{" "}
              <code>ServerStyleSheet</code> por petición, lo pasa a{" "}
              <code>StyleSheetManager</code> y vuelca los estilos con{" "}
              <code>useServerInsertedHTML</code>. El resultado es HTML con CSS
              desde la primera respuesta, sin parpadeo ni errores de
              hidratación.
            </p>
            <div className="callout">
              <strong>Tipos de Yoga:</strong> los <code>.d.ts</code> publicados
              por Yoga 7 son incompletos (por ejemplo, <code>Button</code> no
              declara <code>children</code>). El archivo{" "}
              <code>lib/yoga-components.ts</code> centraliza un adaptador tipado
              para que el resto del proyecto mantenga TypeScript estricto sin
              llenar los componentes de casts.
            </div>

            <h2>Tema y tokens</h2>
            <p>
              El tema raíz está en <code>lib/theme.ts</code>. Usa{" "}
              <code>createTheme</code> para partir de los tokens oficiales de
              Yoga y cambiar el primario al verde <code>hope</code> y el
              secundario a <code>stamina</code>. El catálogo muestra el tema
              personalizado frente al tema oficial y una selección de tokens de
              color, espaciado, radios y tipografía.
            </p>
            <pre tabIndex={0}>
              <code>{`import { createTheme } from "@gympass/yoga";

export const brandTheme = createTheme((tokens) => ({
  colors: {
    primary: tokens.colors.hope,
    secondary: tokens.colors.stamina,
  },
}));`}</code>
            </pre>
            <p>
              La tipografía Rubik se carga con <code>FontLoader</code> de Yoga.
              Si prefieres fuentes autoalojadas, puedes sustituirlo por{" "}
              <code>next/font/google</code> y sobrescribir la familia en el tema
              y en los estilos globales.
            </p>

            <h2>Datos locales de demostración</h2>
            <p>
              No hay backend ni variables de entorno obligatorias. Los
              check-ins, hábitos y reservas viven en <code>localStorage</code>{" "}
              bajo la clave <code>with-yoga:wellness:v1</code>. El estado se
              valida al cargar y se descarta si está corrupto. En{" "}
              <Link href="/progreso">Progreso</Link> puedes restablecer los
              datos de demo con confirmación.
            </p>
            <p>
              Para conectar un backend real, sustituye las acciones de{" "}
              <code>components/wellness-provider.tsx</code> por llamadas a tu
              API o servicio. Las vistas consumen el contexto y no necesitan
              cambios.
            </p>

            <h2 id="compatibilidad">Compatibilidad y decisiones técnicas</h2>
            <div className="callout callout-warm">
              <strong>Yoga 7 + React 19:</strong> Yoga mantiene abierto el issue{" "}
              <a
                href="https://github.com/gympass/yoga/issues/857"
                target="_blank"
                rel="noreferrer"
              >
                #857 sobre soporte oficial de React 19
              </a>
              . Esta plantilla usa Next.js 16.5.3, React 19.3.1 y{" "}
              <code>styled-components 4.4.1</code>, y verifica con Playwright y
              axe-core todos los componentes que muestra.
            </div>
            <ul>
              <li>
                <strong>styled-components 4.4.1:</strong> es la última versión
                4.x y la que exige el peer <code>^4.4.0</code> de Yoga. No se
                actualiza a 5.x o 6.x porque Yoga no las declara compatibles.
              </li>
              <li>
                <strong>Peer dependencies:</strong> Yoga declara peers de React
                Native y de iconos aunque solo usemos la parte web. Por eso{" "}
                <code>.npmrc</code> activa <code>legacy-peer-deps=true</code> y
                las versiones se fijan de forma exacta.
              </li>
              <li>
                <strong>lodash:</strong> el Datepicker de Yoga importa{" "}
                <code>lodash</code> completo aunque el paquete solo declare{" "}
                <code>lodash.get</code>. Se añade <code>lodash</code> como
                dependencia directa para que el build de Turbopack resuelva.
              </li>
              <li>
                <strong>@gympass/yoga-icons:</strong> se instala como
                dependencia directa porque Yoga importa iconos al cargar sus
                temas.
              </li>
              <li>
                <strong>TypeScript 6.0.3:</strong> TypeScript 7 todavía no
                cumple el peer de <code>eslint-config-next 16.5.3</code>.
              </li>
            </ul>

            <h3>Componentes fuera del catálogo</h3>
            <ul>
              <li>
                <strong>AutoComplete:</strong> tiene un bug abierto (#980) por
                el que no actualiza su valor cuando cambia la prop{" "}
                <code>value</code>.
              </li>
              <li>
                <strong>Checkbox:</strong> además del issue #981 (reenvía{" "}
                <code>id</code>, <code>name</code> y <code>data-*</code> al
                wrapper y al input), su input oculto lleva{" "}
                <code>aria-hidden</code> y sigue siendo focusable, lo que
                provoca una violación de axe. El formulario usa un checkbox
                nativo estilizado (<code>components/check-field.tsx</code>).
              </li>
              <li>
                <strong>Dropdown:</strong> su input no recibe un nombre
                accesible (el <code>label</code> es solo visual), así que se
                omite del catálogo; en los filtros se usa un{" "}
                <code>&lt;select&gt;</code> nativo etiquetado.
              </li>
              <li>
                <strong>Spinner:</strong> aplica <code>aria-label</code> a un{" "}
                <code>span</code> sin rol, lo que axe marca como atributo ARIA
                no permitido. Se omite hasta que Yoga lo corrija.
              </li>
              <li>
                <strong>Slider:</strong> se incluye con el wrapper{" "}
                <code>LabeledSlider</code>, que añade <code>aria-label</code> y
                navegación con teclado al handle de rc-slider 8 (la versión que
                usa Yoga) porque la librería no lo permite directamente.
              </li>
              <li>
                <strong>Heading.Title y Feedback:</strong> generan un{" "}
                <code>h1</code> interno aunque se usen dentro de una sección; se
                omiten del catálogo para no duplicar encabezados principales.
              </li>
              <li>
                <strong>Datepicker, Menu, NavigationMenu y PlanCard:</strong> no
                se incluyen en esta primera iteración para no publicar demos a
                medias; sus APIs están disponibles en Yoga si las necesitas.
              </li>
              <li>
                <strong>Rating interactivo:</strong> funciona con ratón; en el
                catálogo se muestra en modo lectura.
              </li>
            </ul>

            <h2>Pruebas y accesibilidad</h2>
            <ul>
              <li>
                <strong>Vitest + Testing Library:</strong> validación y
                almacenamiento del check-in, selectores de racha y semana,
                filtros de actividades y reservas.
              </li>
              <li>
                <strong>Playwright:</strong> navegación, check-in persistente
                tras recargar, reservas, restablecimiento de datos, catálogo de
                componentes, overlays, 404, sitemap y robots.
              </li>
              <li>
                <strong>axe-core:</strong> WCAG 2.1 A/AA en todas las rutas y en
                estados con diálogos abiertos, en escritorio y móvil.
              </li>
            </ul>

            <h2>Despliegue en Vercel</h2>
            <p>
              El flujo de build y despliegue lo lleva Vercel; el repositorio no
              incluye workflow de CI. Next.js se detecta automáticamente y no
              hace falta <code>vercel.json</code>.
            </p>
            <ol>
              <li>Importa el repositorio en Vercel o conecta tu fork.</li>
              <li>
                Configura <code>NEXT_PUBLIC_SITE_URL</code> si quieres fijar la
                URL canónica de producción o de un preview. Si no se define, se
                usa <code>https://with-yoga-sigma.vercel.app</code>.
              </li>
              <li>
                Despliega. Puedes personalizar el nombre del sitio en{" "}
                <code>lib/site.ts</code>, las actividades en{" "}
                <code>lib/activities.ts</code> y el tema en{" "}
                <code>lib/theme.ts</code>.
              </li>
            </ol>

            <h2>Licencia y créditos</h2>
            <p>
              Distribuido bajo licencia MIT; consulta el archivo{" "}
              <code>LICENSE</code> en la raíz del repositorio. Yoga Design
              System es un proyecto de Wellhub/Gympass publicado bajo licencia
              MIT y se consume como dependencia <code>@gympass/yoga</code>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
