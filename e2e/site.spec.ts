import { expect, test } from "@playwright/test";

const routes = [
  {
    path: "/",
    title: /Bienestar Yoga/,
    heading: "Un momento para volver a ti.",
  },
  {
    path: "/actividades",
    title: /Actividades/,
    heading: "Encuentra tu próxima pausa.",
  },
  {
    path: "/actividades/yoga-suave-al-amanecer",
    title: /Yoga suave al amanecer/,
    heading: "Yoga suave al amanecer",
  },
  {
    path: "/progreso",
    title: /Progreso/,
    heading: "Pequeños pasos, semana a semana.",
  },
  {
    path: "/componentes",
    title: /Componentes/,
    heading: "Yoga Design System en acción.",
  },
  {
    path: "/guia",
    title: /Guía de inicio/,
    heading: "De la plantilla a tu propio proyecto.",
  },
];

test.describe("Sitio y navegación", () => {
  for (const route of routes) {
    test(`carga ${route.path} con título, h1 y canonical`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(route.title);
      await expect(
        page.getByRole("heading", { level: 1, name: route.heading }),
      ).toBeVisible();
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      const href = await canonical.getAttribute("href");
      expect(href).toContain("https://with-yoga-sigma.vercel.app");
      if (route.path !== "/") {
        expect(href).toContain(route.path);
      }
    });
  }

  test("la 404 personalizada responde 404", async ({ page }) => {
    const response = await page.goto("/no-existe");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Respira hondo: esta página no existe.",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Volver al panel" }),
    ).toHaveAttribute("href", "/");
  });

  test("sitemap, robots y metadatos sociales están disponibles", async ({
    request,
  }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain("https://with-yoga-sigma.vercel.app/");
    expect(sitemapText).toContain("/actividades/yoga-suave-al-amanecer");
    expect(sitemapText).toContain("/componentes");

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    const robotsText = await robots.text();
    expect(robotsText).toContain("User-Agent: *");
    expect(robotsText).toContain(
      "Sitemap: https://with-yoga-sigma.vercel.app/sitemap.xml",
    );
    expect(robotsText).toContain("Host: https://with-yoga-sigma.vercel.app");

    const og = await request.get("/opengraph-image");
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/png");
  });

  test("el enlace de salto aparece con teclado y lleva al contenido", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Saltar al contenido" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/#contenido$/);
    await expect(page.locator("#contenido")).toBeFocused();
  });

  test("el menú móvil se abre, navega y se cierra con Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator(".desktop-nav")).toBeHidden();

    const openButton = page.getByRole("button", { name: "Abrir menú" });
    await openButton.click();
    await expect(
      page.getByRole("navigation", { name: "Navegación móvil" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Actividades" }).last(),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-nav")).toBeHidden();

    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page
      .getByRole("navigation", { name: "Navegación móvil" })
      .getByRole("link", { name: "Progreso" })
      .click();
    await expect(page).toHaveURL(/\/progreso$/);
    await expect(page.locator("#mobile-nav")).toBeHidden();
  });
});
