import { expect, test } from "@playwright/test";

test.describe("Catálogo de componentes", () => {
  test("las secciones y los controles principales están disponibles", async ({
    page,
  }) => {
    await page.goto("/componentes");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Yoga Design System en acción.",
      }),
    ).toBeVisible();

    for (const section of [
      "Tipografía y layout",
      "Botones e iconos",
      "Formularios y controles",
      "Datos y feedback",
      "Navegación y overlays",
      "Tema y tokens",
    ]) {
      await expect(
        page.getByRole("heading", { level: 2, name: section }),
      ).toBeVisible();
    }

    const navigation = page.getByRole("navigation", {
      name: "Secciones del catálogo",
    });
    await navigation.getByRole("link", { name: "Formularios" }).click();
    await expect(page).toHaveURL(/#formularios$/);
  });

  test("formularios: checkbox, radios, slider y chips responden", async ({
    page,
  }) => {
    await page.goto("/componentes");

    const reminderCheckbox = page.getByRole("checkbox", {
      name: "Acepto recibir recordatorios de mis sesiones",
    });
    await expect(reminderCheckbox).toBeChecked();
    await reminderCheckbox.click();
    await expect(reminderCheckbox).not.toBeChecked();

    await page.locator(".radio-inline").filter({ hasText: /^No$/ }).click();
    await expect(
      page.getByRole("radio", { name: /No, prefiero/ }),
    ).toBeChecked();

    const slider = page.getByRole("slider", { name: "Nivel de energía" });
    await expect(slider).toHaveAttribute("aria-valuenow", "3");
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    await expect(slider).toHaveAttribute("aria-valuenow", "4");
    await expect(page.getByText("Nivel de energía: 4")).toBeVisible();

    await page.getByRole("button", { name: "movilidad" }).click();
    await expect(
      page.locator(".demo-note").filter({ hasText: "Chips activos" }),
    ).toContainText("yoga, movilidad");
    await page.getByRole("button", { name: "yoga", exact: true }).click();
    await expect(
      page.locator(".demo-note").filter({ hasText: "Chips activos" }),
    ).toContainText("movilidad");

    const nameInput = page.getByLabel(/Nombre/);
    await nameInput.fill("Ana");
    await expect(nameInput).toHaveValue("Ana");
  });

  test("feedback: banner, snackbar y stepper", async ({ page }) => {
    await page.goto("/componentes");

    await page.getByRole("button", { name: "Recordármelo" }).click();
    await expect(page.getByText("Recordatorio activado.")).toBeVisible();

    await page.getByRole("button", { name: "Mostrar Snackbar" }).click();
    const snackbar = page.locator("[data-testid=snackbar]");
    await expect(snackbar).toBeVisible();
    await expect(snackbar).toContainText("Sesión reservada en modo demo.");
    await snackbar.getByRole("button", { name: "Cerrar aviso" }).click();
    await expect(snackbar).toHaveCount(0);

    await expect(
      page.getByText("Paso 1: registra cómo llegas hoy."),
    ).toBeVisible();
    await page.getByRole("button", { name: "Anterior" }).isDisabled();
    await page.getByRole("button", { name: "Siguiente" }).click();
    await expect(
      page.getByText("Paso 2: elige una actividad que te apetezca."),
    ).toBeVisible();
    await page.getByRole("button", { name: "Siguiente" }).click();
    await expect(
      page.getByText("Paso 3: guarda tu plaza de demostración."),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Siguiente" }),
    ).toBeDisabled();
    await page.getByRole("button", { name: "Anterior" }).click();
    await expect(
      page.getByText("Paso 2: elige una actividad que te apetezca."),
    ).toBeVisible();
  });

  test("acordeón, popover, dialog, drawer y bottom sheet", async ({ page }) => {
    await page.goto("/componentes");

    const accordionButton = page.getByRole("button", {
      name: /¿Cómo se guardan mis datos/,
    });
    const accordionCollapsed = () =>
      page.getByText("La demo no tiene backend.").evaluate((element) => {
        let node = element.parentElement;
        while (node) {
          if (getComputedStyle(node).maxHeight === "0px") {
            return true;
          }
          node = node.parentElement;
        }
        return false;
      });
    await expect.poll(accordionCollapsed).toBe(false);
    await accordionButton.click();
    await expect.poll(accordionCollapsed).toBe(true);
    await accordionButton.click();
    await expect.poll(accordionCollapsed).toBe(false);

    await page.getByRole("button", { name: "Mostrar consejo" }).click();
    const tooltip = page.getByRole("tooltip");
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toContainText("Consejo de uso");
    await page
      .getByRole("heading", { level: 1, name: "Yoga Design System en acción." })
      .click();
    await expect(tooltip).toHaveCount(0);

    const dialogTrigger = page.getByRole("button", { name: "Abrir Dialog" });
    await dialogTrigger.click();
    let dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    await expect(
      dialog.getByRole("heading", { name: "Diálogo de ejemplo" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(dialogTrigger).toBeFocused();

    await page.getByRole("button", { name: "Abrir Drawer" }).click();
    dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: "Panel lateral" }),
    ).toBeVisible();
    await dialog.getByRole("button", { name: "Cerrar", exact: true }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await page.getByRole("button", { name: "Abrir BottomSheet" }).click();
    dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Hoja inferior")).toBeVisible();
    await dialog.getByRole("button", { name: "Cerrar", exact: true }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
