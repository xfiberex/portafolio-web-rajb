import { expect, test } from "@playwright/test";
import { revelarTodaLaPagina } from "./util/pagina";

/**
 * Un `mailto:` no hace nada si no hay programa de correo configurado, y la
 * página no puede saberlo. Por eso la dirección también se puede copiar.
 */
const CORREO = /^[^@\s]+@[^@\s]+\.[a-z]+$/;

test.describe("Contacto", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await revelarTodaLaPagina(page);
  });

  test("«Enviar email» es un enlace mailto y la dirección está a la vista", async ({ page }) => {
    const enlace = page.getByRole("link", { name: "Enviar email" });
    await expect(enlace).toHaveAttribute("href", /^mailto:/);

    const direccion = (await enlace.getAttribute("href"))!.replace("mailto:", "");
    expect(direccion).toMatch(CORREO);
    await expect(page.locator("#contact").getByText(direccion, { exact: true })).toBeVisible();
  });

  test("«Copiar correo» copia la dirección y lo confirma", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByRole("button", { name: "Copiar correo" }).click();

    await expect(page.getByRole("button", { name: "Correo copiado" })).toBeVisible();
    await expect(page.locator("#contact").getByRole("status")).toHaveText("Dirección de correo copiada.");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(CORREO);
  });

  test("si el navegador no deja copiar, lo dice", async ({ page }) => {
    await page.evaluate(() => {
      navigator.clipboard.writeText = () => Promise.reject(new Error("denegado"));
    });
    await page.getByRole("button", { name: "Copiar correo" }).click();

    await expect(page.locator("#contact").getByRole("status")).toBeVisible();
    await expect(page.locator("#contact").getByRole("status")).toContainText("No se pudo copiar");
  });
});
