import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { DailyCheckIn } from "@/components/daily-check-in";
import { WellnessProvider, useWellness } from "@/components/wellness-provider";
import { YogaProvider } from "@/components/yoga-provider";
import { toDateKey } from "@/lib/dates";
import { WELLNESS_STORAGE_KEY } from "@/lib/wellness-storage";

function renderWithProviders(ui = <DailyCheckIn />) {
  return render(
    <YogaProvider>
      <WellnessProvider>{ui}</WellnessProvider>
    </YogaProvider>,
  );
}

function readStoredState() {
  const raw = localStorage.getItem(WELLNESS_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function ResetHarness() {
  const { resetDemo } = useWellness();
  return (
    <>
      <button type="button" onClick={resetDemo}>
        Reiniciar demo
      </button>
      <DailyCheckIn />
    </>
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe("DailyCheckIn", () => {
  it("valida el formulario, enfoca el campo inválido y no guarda nada", async () => {
    const user = userEvent.setup();
    renderWithProviders();

    const submit = await screen.findByRole("button", {
      name: "Guardar check-in",
    });
    await waitFor(() => expect(submit).toBeEnabled());
    await user.click(submit);

    const error = await screen.findByText("Indica cuántas horas has dormido.");
    expect(error).toBeInTheDocument();

    const sleepInput = screen.getByLabelText(/Horas de sueño/);
    expect(sleepInput).toHaveAttribute("aria-invalid", "true");
    await waitFor(() => expect(sleepInput).toHaveFocus());
    expect(readStoredState()?.checkIns ?? {}).toEqual({});

    await user.type(sleepInput, "15");
    await user.click(submit);
    expect(
      await screen.findByText("Indica entre 1 y 14 horas de sueño."),
    ).toBeInTheDocument();

    await user.clear(sleepInput);
    await user.type(sleepInput, "7,5");
    expect(
      screen.queryByText("Indica cuántas horas has dormido."),
    ).not.toBeInTheDocument();
  });

  it("guarda el check-in, marca hábitos y permite actualizarlo", async () => {
    const user = userEvent.setup();
    renderWithProviders();

    const submit = await screen.findByRole("button", {
      name: "Guardar check-in",
    });
    await waitFor(() => expect(submit).toBeEnabled());

    await user.type(screen.getByLabelText(/Horas de sueño/), "7,5");
    await user.click(screen.getByRole("checkbox", { name: "Hidratación" }));
    await user.click(submit);

    expect(await screen.findByText("Check-in guardado")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Actualizar check-in" }),
    ).toBeInTheDocument();

    const todayKey = toDateKey(new Date());
    await waitFor(() => {
      const stored = readStoredState();
      expect(stored.checkIns[todayKey]).toMatchObject({
        mood: 3,
        energy: 3,
        sleepHours: 7.5,
        habits: ["agua"],
        notes: "",
      });
    });

    await user.type(
      screen.getByRole("textbox", { name: "Notas del día" }),
      "Con calma",
    );
    await user.click(
      screen.getByRole("button", { name: "Actualizar check-in" }),
    );
    await waitFor(() => {
      const stored = readStoredState();
      expect(stored.checkIns[todayKey].notes).toBe("Con calma");
    });
  });

  it("muestra el error de notas demasiado largas", async () => {
    const user = userEvent.setup();
    renderWithProviders();

    const submit = await screen.findByRole("button", {
      name: "Guardar check-in",
    });
    await waitFor(() => expect(submit).toBeEnabled());
    await user.type(screen.getByLabelText(/Horas de sueño/), "7");

    fireEvent.change(screen.getByRole("textbox", { name: "Notas del día" }), {
      target: { value: "a".repeat(281) },
    });
    expect(screen.getByText("281/280 caracteres")).toBeInTheDocument();

    await user.click(submit);
    expect(
      await screen.findByText("El diario admite como máximo 280 caracteres."),
    ).toBeInTheDocument();
  });

  it("carga un check-in existente al montar", async () => {
    const todayKey = toDateKey(new Date());
    localStorage.setItem(
      WELLNESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        checkIns: {
          [todayKey]: {
            date: todayKey,
            mood: 5,
            energy: 4,
            sleepHours: 8.5,
            habits: ["agua", "respiracion"],
            notes: "Buen día",
            updatedAt: `${todayKey}T09:00:00.000Z`,
          },
        },
        bookings: [],
      }),
    );

    renderWithProviders();

    await waitFor(() =>
      expect(screen.getByLabelText(/Horas de sueño/)).toHaveValue("8,5"),
    );
    expect(
      screen.getByRole("button", { name: "Actualizar check-in" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Hidratación" })).toBeChecked();
    expect(screen.getByRole("textbox", { name: "Notas del día" })).toHaveValue(
      "Buen día",
    );
  });

  it("limpia el formulario cuando se restablecen los datos de demo", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ResetHarness />);

    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Guardar check-in" }),
      ).toBeEnabled(),
    );
    await user.type(screen.getByLabelText(/Horas de sueño/), "6,5");
    await user.click(screen.getByRole("button", { name: "Guardar check-in" }));
    expect(await screen.findByText("Check-in guardado")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reiniciar demo" }));

    await waitFor(() =>
      expect(screen.getByLabelText(/Horas de sueño/)).toHaveValue(""),
    );
    expect(
      screen.getByRole("button", { name: "Guardar check-in" }),
    ).toBeInTheDocument();
    await waitFor(() => expect(readStoredState()?.checkIns ?? {}).toEqual({}));
  });
});
