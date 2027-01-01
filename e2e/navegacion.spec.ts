import { expect, test } from "@playwright/test";

/**
 * Bloques 2 y 3 de T2-10: menú móvil, skip link y `aria-current`.
 */

const TOGGLE = /menú de navegación/i;
const MENU = "#menu-principal";

test.describe("Menú móvil", () => {
  // Por debajo de `lg` (1024px) el nav de escritorio está oculto.
  test.use({ viewport: { width: 390, height: 844 } });

  test("alterna aria-expanded y no cambia el alto del header", async ({ page }) => {
    await page.goto("/");

    const toggle = page.getByRole("button", { name: TOGGLE });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(MENU)).toBeHidden();

    /* El motivo de que el panel sea `absolute`: si estuviera en el flujo,
       abrir el menú empujaría todas las secciones hacia abajo y los anchors
       nativos aterrizarían desplazados. Ese fue el bug que obligaba a un
       setTimeout de 100ms + scrollTo manual. */
    const altoCerrado = (await page.locator("header").boundingBox())?.height;

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(MENU)).toBeVisible();

    const altoAbierto = (await page.locator("header").boundingBox())?.height;
    expect(altoAbierto, "el menú abierto cambió el alto del header").toBe(altoCerrado);
  });

  test("Escape cierra y devuelve el foco al botón", async ({ page }) => {
    await page.goto("/");

    const toggle = page.getByRole("button", { name: TOGGLE });
    await toggle.click();
    await expect(page.locator(MENU)).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(page.locator(MENU)).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle, "Escape cerró el menú pero perdió el foco").toBeFocused();
  });

  test("pulsar un enlace cierra el menú", async ({ page }) => {
    await page.goto("/");

    const toggle = page.getByRole("button", { name: TOGGLE });
    await toggle.click();
    await page.locator(`${MENU} a[href="#projects"]`).click();

    await expect(page.locator(MENU)).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  /* Sin movimiento reducido A PROPÓSITO: toda la suite corre con él, y así
     el fallo no se veía. Al animar `height` hasta 0, Framer Motion llamaba a
     `scrollTo` y cancelaba el desplazamiento suave: el menú se cerraba y la
     página se quedaba arriba. Estuvo en producción. */
  for (const id of ["projects", "contact"]) {
    test(`pulsar un enlace lleva de verdad a #${id}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("/");

      await page.getByRole("button", { name: TOGGLE }).click();
      await expect(page.locator(MENU)).toBeVisible();
      /* Esperar a que termine de abrirse, como haría una persona. Pulsando a
         media animación el fallo no ocurre y esta prueba daba un falso verde:
         lo destapó volver a poner el código roto. */
      await page.waitForTimeout(500);
      await page.locator(`${MENU} a[href="#${id}"]`).click();

      /* 300 px y no 65: Contacto es la última sección y la página se acaba
         antes de que su borde llegue a la barra. */
      await expect
        .poll(() => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), {
          message: "el menú se cerró pero la página no llegó a la sección",
          timeout: 10_000,
        })
        .toBeLessThan(300);
    });
  }
});

test.describe("Skip link", () => {
  test("es el primer elemento del orden de foco y salta a <main>", async ({ page }) => {
    await page.goto("/");
    const skip = page.getByRole("link", { name: "Saltar al contenido" });

    /* Esperar a que exista ANTES de pulsar Tab. `goto` resuelve en `load`,
       pero React 19 monta en una tarea programada que, en un runner de CI
       cargado, puede llegar después: el único Tab caía en un documento
       vacío, el foco se quedaba en <body> y el enlace aparecía un instante
       más tarde sin que nadie volviera a tabular. Pasó en CI el 2026-09-10
       (marcada «flaky»: falló a los 5 s y pasó en el reintento); el log
       mostraba el enlace resuelto 14 veces pero nunca enfocado. */
    await expect(skip).toBeAttached();

    /* Un Tab desde el documento recién cargado. Si algún elemento se cuela
       delante, quien navega con teclado ya no puede saltar los 8 enlaces
       del nav sin tabular por todos ellos. */
    await page.keyboard.press("Tab");

    await expect(skip).toBeFocused();
    // `sr-only` hasta recibir foco: si sigue oculto, nadie lo ve al tabular.
    await expect(skip, "el skip link no se hace visible al recibir foco").toBeVisible();

    await page.keyboard.press("Enter");

    /* `<main tabIndex={-1}>` existe precisamente para esto: sin el
       tabindex, varios navegadores hacen scroll pero dejan el foco atrás. */
    await expect(page.locator("#main")).toBeFocused();
  });
});

test.describe("aria-current sigue a la sección activa", () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  for (const id of ["about", "projects", "skills", "education"]) {
    test(`marca #${id} al navegar hasta esa sección`, async ({ page }) => {
      await page.goto("/");

      await page.locator(`header a[href="#${id}"]`).first().click();

      const enlace = page.locator(`header ul a[href="#${id}"]`);
      await expect(enlace).toHaveAttribute("aria-current", "true", { timeout: 10_000 });

      /* Exactamente uno. El scrollspy cachea la geometría y la relee con un
         ResizeObserver; una regresión típica es que dos secciones queden
         marcadas a la vez, y el indicador `layoutId` entonces parpadea. */
      await expect(page.locator('header a[aria-current="true"]')).toHaveCount(1);
    });
  }

  /* Antes esta prueba congelaba el hueco: afirmaba que arriba del todo NO
     había ningún enlace marcado, porque `navItems` no incluía "home" y el
     wordmark nunca recibía `aria-current`. Al cerrar **T3-18** falló con el
     mensaje que llevaba escrito para este momento, que era justo su razón
     de ser. Ahora afirma el comportamiento correcto. */
  test("el wordmark recibe aria-current arriba del todo (T3-18)", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#home")).toBeInViewport();

    const wordmark = page.locator('header a[href="#home"]');
    await expect(wordmark).toHaveAttribute("aria-current", "true", { timeout: 10_000 });
    await expect(page.locator('header a[aria-current="true"]')).toHaveCount(1);
  });

  test("el wordmark deja de estar marcado al bajar a otra sección", async ({ page }) => {
    await page.goto("/");
    await page.locator('header ul a[href="#skills"]').click();

    await expect(page.locator('header ul a[href="#skills"]')).toHaveAttribute("aria-current", "true", {
      timeout: 10_000,
    });
    /* La parte que de verdad importa: que no queden DOS marcados. El
       wordmark y los enlaces del nav se calculan por separado, así que es
       fácil que se solapen sin que nadie lo note. */
    await expect(page.locator('header a[href="#home"]')).not.toHaveAttribute("aria-current", "true");
    await expect(page.locator('header a[aria-current="true"]')).toHaveCount(1);
  });
});
