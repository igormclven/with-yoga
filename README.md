# Bienestar Yoga

Plantilla base de bienestar construida con **Next.js App Router**, **React 19** y **Yoga Design System** (`@gympass/yoga`). Incluye una mini app funcional, un catálogo interactivo de componentes, documentación en español, pruebas unitarias y end-to-end, y accesibilidad verificada con axe-core.

El objetivo es servir como punto de partida reutilizable: la lógica de demo vive en el navegador (`localStorage`), sin backend ni variables obligatorias, y todo el flujo de build y despliegue lo gestiona Vercel.

## Stack y versiones

| Pieza                  | Versión                 | Notas                                                                |
| ---------------------- | ----------------------- | -------------------------------------------------------------------- |
| Node.js                | 26 LTS                  | Fijado en `.nvmrc`; `engines.node >= 26`                             |
| Next.js                | 16.5.3                  | App Router y Turbopack                                               |
| React / React DOM      | 19.3.1                  | Componentes cliente en el límite de Yoga                             |
| TypeScript             | 6.0.3                   | Estricto; TypeScript 7 aún no cumple el peer de `eslint-config-next` |
| Yoga Design System     | `@gympass/yoga` 7.145.6 | Última versión publicada (dic. 2026)                                 |
| `styled-components`    | 4.4.1                   | Última 4.x; Yoga declara el peer `^4.4.0`                            |
| `@gympass/yoga-icons`  | 1.58.2                  | Iconos usados por Yoga y por la app                                  |
| `@gympass/yoga-tokens` | 3.9.0                   | Tokens de color, espaciado, radios y tipografía                      |
| `lodash`               | 4.18.1                  | Workaround: el Datepicker de Yoga importa `lodash` completo          |
| ESLint                 | 10.17.0                 | `eslint-config-next` 16.5.3 + Prettier                               |
| Prettier               | 3.10.3                  | Formato del proyecto                                                 |
| Vitest                 | 5.1.2                   | Con jsdom, Testing Library y `@vitejs/plugin-react`                  |
| Playwright             | 1.66.1                  | Con `@axe-core/playwright` 4.14.1                                    |

## Qué incluye

- **Panel (`/`)**: saludo con fecha, racha, resumen semanal, check-in diario con ánimo, energía, horas de sueño, hábitos y notas, y sesión recomendada.
- **Actividades (`/actividades` y `/actividades/[slug]`)**: catálogo de sesiones con búsqueda, filtros por categoría y nivel, detalle con horarios y reserva/cancelación local.
- **Progreso (`/progreso`)**: racha, medias semanales de ánimo, energía y sueño, hábitos con `Progress`, diario reciente, reservas guardadas y restablecimiento de datos de demo con confirmación.
- **Componentes (`/componentes`)**: catálogo interactivo de más de 25 componentes estables de Yoga con notas de accesibilidad, tema personalizado frente al oficial y tokens.
- **Guía (`/guia`)**: instalación, scripts, arquitectura, integración de Yoga con App Router, compatibilidad, exclusiones y despliegue en Vercel.
- **Calidad**: metadatos, canonical, Open Graph, sitemap, `robots.txt`, 404 personalizada, enlace de salto, 33 pruebas unitarias y 33 pruebas Playwright/axe-core en escritorio y móvil.

## Puesta en marcha

Requisitos: Node 26 LTS y npm.

```bash
nvm use
npm install
npm run dev
```

Abre `http://localhost:3000`.

### Scripts

```bash
npm run dev          # desarrollo con Turbopack
npm run build        # build de producción
npm run start        # servidor de producción
npm run lint         # ESLint 10
npm run typecheck    # next typegen + tsc --noEmit
npm run format       # Prettier
npm run format:check # comprobación de formato
npm test             # Vitest + Testing Library
npm run test:e2e     # Playwright + axe-core
npm run check        # formato, lint, tipos, tests unitarios y build
```

## Variables de entorno

No hay variables obligatorias. Copia `.env.example` si quieres personalizar la URL pública:

```bash
# Opcional. Si no se define, se usa https://with-yoga-sigma.vercel.app
NEXT_PUBLIC_SITE_URL=
```

`NEXT_PUBLIC_SITE_URL` se valida (solo `http` o `https`), se le quita la barra final y se usa en canonical, Open Graph, sitemap y `robots.txt`.

## Estructura del proyecto

```text
app/
  layout.tsx                  # metadatos, providers, cabecera y pie
  page.tsx + home-view.tsx    # panel con check-in y resumen
  actividades/
    page.tsx                  # catálogo con filtros y reservas
    [slug]/page.tsx           # detalle SSG por actividad
  progreso/                   # racha, hábitos, diario y reset
  componentes/                # catálogo interactivo de Yoga
  guia/                       # documentación integrada
  not-found.tsx               # 404 personalizada
  sitemap.ts, robots.ts       # SEO
  opengraph-image.tsx         # imagen Open Graph dinámica
  icon.svg                    # favicon
components/
  styled-components-registry.tsx
  yoga-provider.tsx           # ThemeProvider + FontLoader
  wellness-provider.tsx       # contexto de estado local
  check-field.tsx             # checkbox nativo accesible
  labeled-slider.tsx          # wrapper accesible para Slider de Yoga
  daily-check-in.tsx
  activity-card.tsx, activity-browser.tsx
  site-header.tsx, site-footer.tsx
lib/
  activities.ts               # datos de ejemplo
  dates.ts                    # utilidades de fechas en español
  wellness-types.ts           # tipos y hábitos
  wellness-store.ts           # store externo + useSyncExternalStore
  wellness-storage.ts         # localStorage validado y versionado
  wellness-selectors.ts       # racha, semana, reservas y plazas
  wellness-validation.ts      # validación del check-in
  theme.ts                    # createTheme con primary=hope
  site.ts, navigation.ts
  yoga-components.ts          # adaptador de tipos de Yoga
tests/                        # Vitest + Testing Library
e2e/                          # Playwright + axe-core
.github/dependabot.yml        # solo npm, agrupado semanalmente
```

## Integración de Yoga con App Router

Yoga 7 es una librería de componentes cliente basada en contextos de React y `styled-components`. En esta plantilla:

1. Las páginas son **Server Components** y conservan los metadatos.
2. La UI interactiva vive en vistas cliente (`home-view.tsx`, `showcase-view.tsx`, etc.).
3. `components/styled-components-registry.tsx` crea un `ServerStyleSheet` por petición, lo pasa a `StyleSheetManager` y vuelca los estilos con `useServerInsertedHTML`. El HTML inicial ya incluye el CSS de Yoga, sin parpadeo ni errores de hidratación.
4. `components/yoga-provider.tsx` envuelve la app con `ThemeProvider` y `FontLoader`.
5. `lib/yoga-components.ts` centraliza un adaptador tipado porque los `.d.ts` publicados por Yoga 7 son incompletos (por ejemplo, `Button` no declara `children`).

### Tema y tokens

El tema raíz está en `lib/theme.ts`:

```ts
import { createTheme } from "@gympass/yoga";

export const brandTheme = createTheme((tokens) => ({
  colors: {
    primary: tokens.colors.hope,
    secondary: tokens.colors.stamina,
  },
}));
```

La tipografía Rubik se carga con `FontLoader` de Yoga. El catálogo compara el tema personalizado con el tema oficial de Yoga.

## Compatibilidad y decisiones técnicas

Yoga 7 sigue teniendo abierto el [issue #857 sobre soporte oficial de React 19](https://github.com/gympass/yoga/issues/857). Esta plantilla usa Next.js 16.5.3 y React 19.3.1 y verifica con pruebas reales todos los componentes que muestra.

- **`styled-components` 4.4.1**: es la última versión 4.x y la que exige el peer `^4.4.0` de Yoga. No debe actualizarse a 5.x o 6.x sin revisar Yoga.
- **`.npmrc` con `legacy-peer-deps=true`**: Yoga declara peers de React Native y de iconos aunque solo se use la parte web. Las versiones se fijan de forma exacta en `package.json` y `package-lock.json`; no se instalan peers nativos innecesarios.
- **`lodash`**: el Datepicker de Yoga importa `lodash` completo aunque el paquete solo declare `lodash.get`. Se añade como dependencia directa para que Turbopack resuelva el build.
- **`@gympass/yoga-icons`**: se instala como dependencia directa porque Yoga importa iconos al cargar sus temas.
- **`vite`**: se añade como devDependency porque Vitest 5 lo declara como peer y `legacy-peer-deps` evita su instalación automática.
- **TypeScript 6.0.3**: TypeScript 7 todavía no cumple el peer de `eslint-config-next 16.5.3`.
- **Dialogs solo al abrirse**: el `usePortal` de Yoga 7 accede a `document` durante el render, así que `Dialog`, `Drawer` y `BottomSheet` se montan condicionalmente solo cuando están abiertos. Así no rompen el prerender estático.

### Catálogo y componentes excluidos

El catálogo incluye 28 componentes web estables de Yoga. Se han dejado fuera, documentando el motivo en `/guia`:

- `AutoComplete`: bug abierto #980 (no actualiza su valor cuando cambia la prop `value`).
- `Checkbox`: issue #981 e input oculto con `aria-hidden` focusable (violación axe); se sustituye por `components/check-field.tsx`, un checkbox nativo estilizado.
- `Dropdown`: su input no recibe un nombre accesible; los filtros usan un `<select>` nativo etiquetado.
- `Spinner`: aplica `aria-label` a un `span` sin rol (atributo ARIA no permitido).
- `Heading.Title` y `Feedback`: generan un `h1` interno aunque se usen en una sección; se omiten para no duplicar encabezados.
- `Slider`: se incluye con `LabeledSlider`, que añade `aria-label` y navegación con teclado al handle de rc-slider 8.
- `Datepicker`, `Menu`, `NavigationMenu` y `PlanCard`: no se incluyen en esta primera iteración para no publicar demos a medias.

## Datos locales de demostración

No hay backend. El estado se guarda en `localStorage` bajo la clave `with-yoga:wellness:v1` con esta forma:

```ts
interface WellnessState {
  version: 1;
  checkIns: Record<string, DailyCheckIn>;
  bookings: Booking[];
}
```

- `lib/wellness-storage.ts` valida y sanea los datos al cargar; si el JSON está corrupto o tiene valores inválidos, se descarta.
- `lib/wellness-store.ts` implementa un store externo suscrito con `useSyncExternalStore`, de modo que la carga desde `localStorage` ocurre tras la hidratación sin provocar diferencias entre servidor y cliente.
- `lib/wellness-selectors.ts` concentra la lógica pura de racha, resumen semanal, reservas y plazas disponibles.
- En `/progreso` puedes restablecer todos los datos de demo con confirmación.

Para conectar un backend real, sustituye las acciones de `lib/wellness-store.ts` por llamadas a tu API; las vistas consumen el contexto y no necesitan cambios.

## Pruebas

- **Vitest + Testing Library (33 tests)**: fechas, validación del check-in, almacenamiento y corrupción de datos, selectores de racha/semana/reservas, formulario de check-in, filtros y reservas del catálogo, y configuración del sitio.
- **Playwright + axe-core (33 pruebas)**: rutas, títulos, canonical, sitemap, robots, Open Graph, 404, enlace de salto, menú móvil, flujo completo de check-in con persistencia y reset, flujo de reserva/cancelación, interacciones del catálogo, overlays, axe WCAG 2.1 A/AA en todas las rutas en escritorio y móvil, axe con diálogo abierto, ausencia de desbordamiento horizontal y de errores de consola.

```bash
npm run check
npm run test:e2e
npm audit
```

`npm audit` no reporta vulnerabilidades en el momento de preparar esta versión.

## Despliegue en Vercel

El flujo de build y despliegue lo lleva Vercel; el repositorio no incluye `.github/workflows/ci.yml`.

1. Importa el repositorio en Vercel (Next.js se detecta automáticamente y no hace falta `vercel.json`).
2. Si quieres fijar la URL canónica, añade `NEXT_PUBLIC_SITE_URL` en **Settings → Environment Variables** para Production y Preview.
3. Despliega. Sin variable, la URL canónica es `https://with-yoga-sigma.vercel.app`.

## Personalización

- **Nombre, descripción y URL**: `lib/site.ts`.
- **Actividades de ejemplo**: `lib/activities.ts`.
- **Tema y color primario**: `lib/theme.ts` y variables de `app/globals.css`.
- **Navbar y rutas**: `lib/navigation.ts`.
- **Textos de la guía**: `app/guia/page.tsx`.
- **Dependencias**: están fijadas de forma exacta. Dependabot abre actualizaciones semanales de npm agrupadas; revisa a mano cualquier propuesta de React 20, TypeScript 7 o `styled-components` 5/6 porque Yoga aún no las declara compatibles.

## Licencia

Distribuido bajo la licencia MIT. Consulta el archivo [LICENSE](./LICENSE).

Yoga Design System es un proyecto de Wellhub/Gympass publicado bajo licencia MIT y se consume como dependencia `@gympass/yoga`. Los iconos de `@gympass/yoga-icons` conservan su licencia MIT.
