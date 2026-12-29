import { afterEach, describe, expect, it } from "vitest";

import { isActivePath } from "@/lib/navigation";
import { getSiteUrl } from "@/lib/site";

afterEach(() => {
  delete process.env.NEXT_PUBLIC_SITE_URL;
});

describe("configuración del sitio", () => {
  it("usa la URL actual como fallback", () => {
    expect(getSiteUrl()).toBe("https://with-yoga-sigma.vercel.app");
  });

  it("acepta una URL válida y elimina la barra final", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://ejemplo.test/";
    expect(getSiteUrl()).toBe("https://ejemplo.test");
  });

  it("ignora valores inválidos o protocolos no web", () => {
    for (const value of [
      "no-es-url",
      "ftp://ejemplo.test",
      "javascript:alert(1)",
    ]) {
      process.env.NEXT_PUBLIC_SITE_URL = value;
      expect(getSiteUrl()).toBe("https://with-yoga-sigma.vercel.app");
    }
  });

  it("detecta la ruta activa incluyendo subrutas", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/actividades", "/")).toBe(false);
    expect(isActivePath("/actividades/yoga", "/actividades")).toBe(true);
    expect(isActivePath("/progreso", "/actividades")).toBe(false);
  });
});
