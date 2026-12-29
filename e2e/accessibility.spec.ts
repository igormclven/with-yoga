import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/actividades",
  "/actividades/yoga-suave-al-amanecer",
  "/progreso",
  "/componentes",
  "/guia",
  "/no-existe",
];

async function expectNoAxeViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const summary = results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`,
  );
  expect(summary, summary.join("\n")).toEqual([]);
}

test.describe("Accesibilidad y responsive", () => {
  for (const viewport of [
    { name: "escritorio", width: 1280, height: 900 },
    { name: "móvil", width: 390, height: 844 },
  ]) {
    test.describe(viewport.name, () => {
      test.use({ viewport });

      for (const route of routes) {
        test(`${route} no tiene violaciones axe ni desbordamiento`, async ({
          page,
        }) => {
          await page.goto(route);
          await expectNoAxeViolations(page);
          const overflow = await page.evaluate(
            () =>
              document.documentElement.scrollWidth >
              document.documentElement.clientWidth,
          );
          expect(overflow).toBe(false);
        });
      }
    });
  }

  test("el diálogo abierto tampoco tiene violaciones axe", async ({ page }) => {
    await page.goto("/componentes");
    await page.getByRole("button", { name: "Abrir Dialog" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expectNoAxeViolations(page);
  });

  test("las rutas no generan errores de consola", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });
    page.on("pageerror", (error) => errors.push(error.message));

    for (const route of routes.slice(0, -1)) {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
    }
    expect(errors).toEqual([]);
  });
});
