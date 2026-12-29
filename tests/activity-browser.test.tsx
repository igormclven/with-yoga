import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ActivityBrowser } from "@/components/activity-browser";
import { WellnessProvider } from "@/components/wellness-provider";
import { YogaProvider } from "@/components/yoga-provider";
import { WELLNESS_STORAGE_KEY } from "@/lib/wellness-storage";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: unknown;
    children: ReactNode;
  } & Record<string, unknown>) => (
    <a href={typeof href === "string" ? href : "#"} {...props}>
      {children}
    </a>
  ),
}));

function renderBrowser() {
  return render(
    <YogaProvider>
      <WellnessProvider>
        <ActivityBrowser />
      </WellnessProvider>
    </YogaProvider>,
  );
}

function activityCards() {
  return document.querySelectorAll(".activity-card");
}

beforeEach(() => {
  localStorage.clear();
});

describe("ActivityBrowser", () => {
  it("filtra por categoría, búsqueda y nivel, y limpia filtros", async () => {
    const user = userEvent.setup();
    renderBrowser();

    expect(
      await screen.findByText("6 actividades disponibles"),
    ).toBeInTheDocument();
    expect(activityCards()).toHaveLength(6);

    await user.click(screen.getByRole("button", { name: "Yoga" }));
    expect(await screen.findByText("2 de 6 actividades")).toBeInTheDocument();
    expect(activityCards()).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: "Todas" }));
    expect(
      await screen.findByText("6 actividades disponibles"),
    ).toBeInTheDocument();

    await user.type(
      screen.getByLabelText("Buscar por actividad o instructor"),
      "Marta",
    );
    expect(await screen.findByText("2 de 6 actividades")).toBeInTheDocument();

    await user.clear(
      screen.getByLabelText("Buscar por actividad o instructor"),
    );
    await user.selectOptions(screen.getByLabelText("Nivel"), "principiante");
    expect(await screen.findByText("2 de 6 actividades")).toBeInTheDocument();
    expect(screen.getByText("Meditación para soltar")).toBeInTheDocument();
    expect(screen.queryByText("Fuerza funcional")).not.toBeInTheDocument();

    const clearButtons = screen.getAllByRole("button", {
      name: "Limpiar filtros",
    });
    await user.click(clearButtons[0]);
    expect(
      await screen.findByText("6 actividades disponibles"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Nivel")).toHaveValue("cualquiera");
  });

  it("muestra el estado vacío y permite recuperar el catálogo", async () => {
    const user = userEvent.setup();
    renderBrowser();

    await user.type(
      screen.getByLabelText("Buscar por actividad o instructor"),
      "inexistente",
    );
    expect(
      await screen.findByText("No hay sesiones con esos filtros."),
    ).toBeInTheDocument();
    expect(activityCards()).toHaveLength(0);

    const emptyState = screen
      .getByText("No hay sesiones con esos filtros.")
      .closest(".empty-state") as HTMLElement;
    await user.click(
      within(emptyState).getByRole("button", { name: "Limpiar filtros" }),
    );

    expect(
      await screen.findByText("6 actividades disponibles"),
    ).toBeInTheDocument();
    expect(activityCards()).toHaveLength(6);
  });

  it("muestra y cancela una reserva guardada", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      WELLNESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        checkIns: {},
        bookings: [
          {
            id: "booking-1",
            activitySlug: "yoga-suave-al-amanecer",
            slotId: "lun-0730",
            createdAt: "2026-03-10T09:00:00.000Z",
          },
        ],
      }),
    );

    renderBrowser();

    const cancel = await screen.findByRole("button", {
      name: "Cancelar reserva",
    });
    expect(
      screen.getByRole("heading", { name: "Mis reservas" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Lunes · 07:30").length).toBeGreaterThan(0);

    await user.click(cancel);

    expect(
      await screen.findByText("Tu semana empieza con una pausa."),
    ).toBeInTheDocument();
    await waitFor(() => {
      const stored = JSON.parse(
        localStorage.getItem(WELLNESS_STORAGE_KEY) ?? "{}",
      );
      expect(stored.bookings).toEqual([]);
    });
  });
});
