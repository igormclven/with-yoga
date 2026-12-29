const fallbackSiteUrl = "https://with-yoga-sigma.vercel.app";

export const siteConfig = {
  name: "Bienestar Yoga",
  shortName: "Bienestar Yoga",
  tagline: "Plantilla de bienestar con Yoga y Next.js",
  description:
    "Mini app de bienestar lista para reutilizar: check-in diario, actividades, progreso y catálogo de componentes con Yoga Design System, Next.js y React.",
  locale: "es_ES",
  language: "es",
} as const;

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    return fallbackSiteUrl;
  }

  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return fallbackSiteUrl;
    }
    return url.toString().replace(/\/$/, "");
  } catch {
    return fallbackSiteUrl;
  }
}
