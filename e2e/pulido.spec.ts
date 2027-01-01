import { expect, test, type Page } from "@playwright/test";
import { revelarTodaLaPagina } from "./util/pagina";

/**
 * T3-08 a T3-11 — Pulido de interfaz, y la cinta de Competencias.
 *
 * Cada prueba congela una medida, no una impresión: las tareas se
 * cerraron midiendo, y lo que las rompería (añadir una feature, alargar un
 * título, cambiar una frase del Hero)
 * es trabajo rutinario de contenido. Estas pruebas avisan cuando pase.
 */

const irA = async (page: Page, width: number) => {
  await page.setViewportSize({ width, height: 900 });
  await page.goto("/");
  await revelarTodaLaPagina(page);
};

test("T3-08: ninguna tarjeta destacada deja más de 120 px bajo los tags", async ({ page }) => {
  await irA(page, 1440);
  const huecos = await page.evaluate(() =>
    [...document.querySelectorAll("#projects article")].slice(0, 3).map((a) => {
      const tags = a.querySelector("ul[aria-label]")!.getBoundingClientRect().bottom;
      // Hasta el borde interior de la tarjeta: los enlaces ya no van al pie.
      const caja = a.querySelector("h4")!.parentElement!;
      return Math.round(caja.getBoundingClientRect().bottom - parseFloat(getComputedStyle(caja).paddingBottom) - tags);
    }),
  );
  for (const h of huecos) expect(h, `huecos: ${huecos.join(" / ")} px`).toBeLessThanOrEqual(120);
});

for (const width of [1024, 1440]) {
  test(`T3-09: los subtítulos de las destacadas arrancan a la misma altura a ${width}px`, async ({ page }) => {
    await irA(page, width);
    const tops = await page.evaluate(() =>
      [...document.querySelectorAll("#projects article")].slice(0, 3).map((a) => {
        const sub = a.querySelector("h4")!.nextElementSibling!;
        return Math.round(sub.getBoundingClientRect().top - a.getBoundingClientRect().top);
      }),
    );
    expect(Math.max(...tops) - Math.min(...tops), `tops: ${tops.join(" / ")}`).toBeLessThanOrEqual(1);
  });
}

for (const width of [320, 375, 640, 1440]) {
  test(`T3-10: el hueco del texto animado reserva justo la frase más larga a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    // Las frases se leen del propio bundle no: se escriben aquí a propósito.
    // Si cambian en Hero.tsx sin cambiar aquí, esta lista queda obsoleta y
    // la prueba deja de medir la frase más larga real: mantener en sincronía.
    const ROLES = [
      "Dos años en operaciones de TI bancarias",
      "Desarrollador Web Full-Stack",
      ".NET y PERN de principio a fin",
    ];
    const r = await page.evaluate((roles) => {
      const c = document.querySelector('[data-testid="hero-rol"]')!;
      const s = c.querySelector("span")!;
      const reservado = Math.round(c.getBoundingClientRect().height);
      const altos = roles.map((t) => {
        s.textContent = t;
        return Math.round(s.getBoundingClientRect().height);
      });
      return { reservado, maximo: Math.max(...altos) };
    }, ROLES);
    expect(r.maximo, "la frase más larga desborda la reserva: volvería el CLS").toBeLessThanOrEqual(r.reservado);
    expect(r.reservado - r.maximo, "sobra reserva: el hueco del Hero volvió").toBeLessThanOrEqual(1);
  });
}

test("T3-11: los cursos son una sola lista, sin una tarjeta por curso", async ({ page }) => {
  await irA(page, 1440);
  const r = await page.evaluate(() => {
    const s = document.querySelector("#certificates")!;
    return { tarjetas: s.querySelectorAll("article").length, filas: s.querySelectorAll("ul > li").length };
  });
  expect(r.tarjetas).toBe(0);
  expect(r.filas).toBeGreaterThan(0);
});

test.describe("Competencias: la cinta", () => {
  const avance = (page: Page) =>
    page.getByTestId("cinta").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).e);

  test("avanza sola y el botón la para y la reanuda (WCAG 2.2.2)", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    // La sección y no la cinta: Playwright espera a que el elemento esté quieto.
    await page.locator("#skills").scrollIntoViewIfNeeded();

    const inicio = await avance(page);
    await expect.poll(() => avance(page), { message: "la cinta no se mueve" }).not.toBe(inicio);

    await page.getByRole("button", { name: "Pausar la cinta" }).click();
    const reanudar = page.getByRole("button", { name: "Reanudar la cinta" });
    await expect(reanudar).toBeVisible();
    // La pausa se aplica en el fotograma siguiente: se mide ya parada.
    await page.waitForTimeout(150);
    const parada = await avance(page);
    await page.waitForTimeout(400);
    expect(await avance(page), "el botón no detiene la cinta").toBe(parada);

    await reanudar.click();
    await expect.poll(() => avance(page), { message: "la cinta no se reanuda" }).not.toBe(parada);
  });

  for (const width of [375, 1440]) {
    test(`con movimiento reducido está quieta y se ve entera a ${width}px`, async ({ page }) => {
      await irA(page, width);

      const r = await page.getByTestId("cinta").evaluate((el) => {
        const marco = el.parentElement!.getBoundingClientRect();
        const visibles = [...el.querySelectorAll("li")].filter((li) => li.getClientRects().length > 0);
        return {
          animacion: getComputedStyle(el).animationName,
          nombres: visibles.map((li) => li.textContent!.trim()),
          cortados: visibles
            .filter((li) => {
              const c = li.getBoundingClientRect();
              return c.left < marco.left - 1 || c.right > marco.right + 1;
            })
            .map((li) => li.textContent!.trim()),
        };
      });

      expect(r.animacion).toBe("none");
      expect(r.cortados, "se cortan sin forma de verlas: la cinta ya no avanza").toEqual([]);
      expect(r.nombres.length, "no se ve ninguna tecnología").toBeGreaterThan(0);
      expect(new Set(r.nombres).size, "la copia de la cinta sigue visible").toBe(r.nombres.length);
      await expect(page.getByRole("button", { name: /la cinta/ })).toHaveCount(0);
    });
  }
});
