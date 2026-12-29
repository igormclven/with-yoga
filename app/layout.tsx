import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StyledComponentsRegistry } from "@/components/styled-components-registry";
import { WellnessProvider } from "@/components/wellness-provider";
import { YogaProvider } from "@/components/yoga-provider";
import { getSiteUrl, siteConfig } from "@/lib/site";

import "./globals.css";

const defaultTitle = `${siteConfig.name} — ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: defaultTitle,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  applicationName: siteConfig.name,
  keywords: [
    "Yoga Design System",
    "Next.js",
    "React",
    "bienestar",
    "plantilla",
    "App Router",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ea",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <StyledComponentsRegistry>
          <YogaProvider>
            <WellnessProvider>
              <SiteHeader />
              <main id="contenido" tabIndex={-1} className="site-main">
                {children}
              </main>
              <SiteFooter />
            </WellnessProvider>
          </YogaProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
