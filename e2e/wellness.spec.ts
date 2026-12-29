import { expect, test } from "@playwright/test";

const STORAGE_KEY = "with-yoga:wellness:v1";

async function getStoredState(page: import("@playwright/test").Page) {
  return page.evaluate((key) => {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
  }, STORAGE_KEY);
}

test.describe("Check-in diario", () => {
  test("valida, guarda, persiste al recargar y permite actualizar", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Check-in de hoy" }),
    ).toBeVisible();

    const submit = page.getByRole("button", { name: "Guardar check-in" });
    await expect(submit).toBeEnabled();
    await submit.click();

    await expect(
      page.getByText("Indica cuántas horas has dormido."),
    ).toBeVisible();
    const sleepInput = page.getByLabel(/Horas de sueño/);
    await expect(sleepInput).toHaveAttribute("aria-invalid", "true");
    await expect(sleepInput).toBeFocused();

    await sleepInput.fill("15");
    await submit.click();
    await expect(
      page.getByText("Indica entre 1 y 14 horas de sueño."),
    ).toBeVisible();

    await sleepInput.fill("7,5");
    await page.locator('label:has(input[name="energy"][value="4"])').click();
    await expect(page.locator('input[name="energy"][value="4"]')).toBeChecked();
    await page.getByRole("checkbox", { name: "Movimiento consciente" }).check();
    await page.getByRole("checkbox", { name: "Hidratación" }).check();
    await page
      .getByRole("textbox", { name: "Notas del día" })
      .fill("Sesión de prueba");

    await submit.click();
    await expect(page.getByText("Check-in guardado")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Actualizar check-in" }),
    ).toBeVisible();

    const stored = await getStoredState(page);
    const checkIns = stored?.checkIns as Record<
      string,
      Record<string, unknown>
    >;
    const entry = Object.values(checkIns)[0];
    expect(entry).toMatchObject({
      mood: 3,
      energy: 4,
      sleepHours: 7.5,
      habits: ["movimiento", "agua"],
      notes: "Sesión de prueba",
    });

    await page.reload();
    await expect(page.getByLabel(/Horas de sueño/)).toHaveValue("7,5");
    await expect(
      page.getByRole("textbox", { name: "Notas del día" }),
    ).toHaveValue("Sesión de prueba");
    await expect(
      page.getByRole("checkbox", { name: "Hidratación" }),
    ).toBeChecked();
    await expect(
      page.getByRole("button", { name: "Actualizar check-in" }),
    ).toBeVisible();
    await expect(page.locator(".metric-value").first()).toHaveText("1");

    await page.getByLabel(/Horas de sueño/).fill("8");
    await page.getByRole("button", { name: "Actualizar check-in" }).click();
    await expect(page.getByText("Check-in guardado")).toBeVisible();
    await page.reload();
    await expect(page.getByLabel(/Horas de sueño/)).toHaveValue("8");
  });

  test("restablece los datos de demo con confirmación y snackbar", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByLabel(/Horas de sueño/).fill("7");
    await page.getByRole("button", { name: "Guardar check-in" }).click();
    await expect(page.getByText("Check-in guardado")).toBeVisible();

    await page.goto("/progreso");
    await expect(
      page.getByRole("heading", { name: "Diario reciente" }),
    ).toBeVisible();
    await expect(page.getByText("Diario reciente")).toBeVisible();
    await expect(page.locator(".diary-entry")).toHaveCount(1);

    await page
      .getByRole("button", { name: "Restablecer datos de demo" })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute("aria-modal", "true");
    await dialog.getByRole("button", { name: "Cancelar" }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator(".diary-entry")).toHaveCount(1);

    await page
      .getByRole("button", { name: "Restablecer datos de demo" })
      .click();
    await page.getByRole("button", { name: "Sí, restablecer" }).click();
    await expect(page.locator("[data-testid=snackbar]")).toContainText(
      "Datos de demo restablecidos",
    );
    await expect(page.getByText("Aún no hay check-ins.")).toBeVisible();
    await expect(page.locator(".diary-entry")).toHaveCount(0);
    const stored = await getStoredState(page);
    expect(stored?.checkIns).toEqual({});
    expect(stored?.bookings).toEqual([]);

    await page.goto("/");
    await expect(page.getByLabel(/Horas de sueño/)).toHaveValue("");
  });
});

test.describe("Actividades y reservas", () => {
  test("filtra, reserva, persiste, cancela y muestra el resumen", async ({
    page,
  }) => {
    await page.goto("/actividades");
    await expect(page.getByText("6 actividades disponibles")).toBeVisible();

    await page.getByRole("button", { name: "Yoga" }).click();
    await expect(page.getByText("2 de 6 actividades")).toBeVisible();
    await page.getByLabel("Buscar por actividad o instructor").fill("dormir");
    await expect(page.getByText("1 de 6 actividades")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Yoga para dormir" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Limpiar filtros" }).click();
    await expect(page.getByText("6 actividades disponibles")).toBeVisible();
    await page.getByLabel("Nivel").selectOption("intermedio");
    await expect(page.getByText("1 de 6 actividades")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Fuerza funcional" }),
    ).toBeVisible();
    await page.getByLabel("Nivel").selectOption("cualquiera");

    await page
      .getByRole("link", { name: "Yoga suave al amanecer" })
      .first()
      .click();
    await expect(page).toHaveURL(/\/actividades\/yoga-suave-al-amanecer$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Yoga suave al amanecer",
    );

    const slotRow = page.locator(".slot-row").first();
    await slotRow.getByRole("button", { name: "Reservar plaza" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute(
      "aria-labelledby",
      "booking-dialog-title",
    );
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);

    await slotRow.getByRole("button", { name: "Reservar plaza" }).click();
    await page.getByRole("button", { name: "Confirmar reserva" }).click();
    await expect(page.locator("[data-testid=snackbar]")).toContainText(
      "Reserva confirmada",
    );
    await expect(slotRow.getByText("Reservada", { exact: true })).toBeVisible();
    await expect(
      slotRow.getByRole("button", { name: "Cancelar" }),
    ).toBeVisible();

    const stored = await getStoredState(page);
    expect(stored?.bookings).toHaveLength(1);

    await page.reload();
    await expect(slotRow.getByText("Reservada", { exact: true })).toBeVisible();

    await page.goto("/progreso");
    await expect(
      page.getByRole("heading", { name: "Reservas guardadas" }),
    ).toBeVisible();
    await expect(page.getByText("Yoga suave al amanecer").last()).toBeVisible();
    await expect(page.getByText("Lunes · 07:30").last()).toBeVisible();

    await page.goto("/actividades");
    await expect(
      page.getByRole("button", { name: "Cancelar reserva" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Cancelar reserva" }).click();
    await expect(
      page.getByText("Tu semana empieza con una pausa."),
    ).toBeVisible();
    const afterCancel = await getStoredState(page);
    expect(afterCancel?.bookings).toEqual([]);
  });
});
