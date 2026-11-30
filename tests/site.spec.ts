import { test, expect, type Page, type ConsoleMessage } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const sections = [
  "about",
  "experience",
  "recommendation",
  "projects",
  "publications",
  "skills",
  "education",
  "languages",
  "contact",
];

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

/** Pretend the visitor already chose a language so the browser-language redirect stays out of the way. */
async function presetLang(page: Page, lang: "es" | "en") {
  await page.addInitScript((l) => {
    try {
      if (!localStorage.getItem("preferred-lang")) localStorage.setItem("preferred-lang", l);
    } catch {
      /* ignore */
    }
  }, lang);
}

for (const { lang, path, title, cv } of [
  { lang: "es", path: "/", title: "Experiencia", cv: "/cv/Nicolas_Paz_Tralma_CV_ES.pdf" },
  { lang: "en", path: "/en/", title: "Experience", cv: "/cv/Nicolas_Paz_Tralma_CV_EN.pdf" },
] as const) {
  test.describe(`home ${lang}`, () => {
    test("loads with every key section, correct lang and no console errors", async ({ page }) => {
      const errors = collectErrors(page);
      await presetLang(page, lang);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nicolás Paz Tralma");
      for (const id of sections) await expect(page.locator(`section#${id}`)).toHaveCount(1);
      await expect(page.locator("#experience-title")).toHaveText(title);
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute(
        "href",
        "https://nicopazt.github.io/",
      );
      await page.mouse.wheel(0, 20000);
      await page.waitForTimeout(500);
      expect(errors).toEqual([]);
    });

    test("CV download serves the PDF for this language", async ({ page, request }) => {
      await presetLang(page, lang);
      await page.goto(path);
      const link = page.getByTestId("cv-download");
      await expect(link).toHaveAttribute("href", cv);
      const res = await request.get(cv);
      expect(res.status()).toBe(200);
      expect(res.headers()["content-type"]).toContain("pdf");
      const downloadPromise = page.waitForEvent("download");
      await link.click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toBe(cv.split("/").pop());
    });

    test("has no detectable accessibility violations (axe)", async ({ page }) => {
      await presetLang(page, lang);
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  });
}

test("no em dash in any rendered text", async ({ page }) => {
  for (const path of ["/", "/en/", "/404.html"]) {
    await presetLang(page, path.startsWith("/en") ? "en" : "es");
    await page.goto(path);
    const html = await page.content();
    expect(html.includes(String.fromCharCode(0x2014)), `em dash found on ${path}`).toBe(false);
  }
});

test("language switch keeps the section and stores the preference", async ({ page }) => {
  await presetLang(page, "es");
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "instant" }),
  );
  await page.waitForTimeout(300);
  // dispatchEvent avoids Playwright's own scroll-into-view, which would move the page first
  await page.locator("[data-lang-switch]").dispatchEvent("click");
  await expect(page).toHaveURL(/\/en\/#projects$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await page.evaluate(() => localStorage.getItem("preferred-lang"))).toBe("en");
  await page.locator("[data-lang-switch]").click();
  await expect(page).toHaveURL(/\/(#\w+)?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test.describe("browser language detection", () => {
  test("English browser is redirected from / to /en/", async ({ browser }) => {
    const context = await browser.newContext({ locale: "en-US" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en\/$/);
    await context.close();
  });

  test("Spanish browser stays on /", async ({ browser }) => {
    const context = await browser.newContext({ locale: "es-CL" });
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForTimeout(300);
    await expect(page).toHaveURL(/\/$/);
    expect(new URL(page.url()).pathname).toBe("/");
    await context.close();
  });

  test("other languages stay in Spanish", async ({ browser }) => {
    const context = await browser.newContext({ locale: "fr-FR" });
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForTimeout(300);
    expect(new URL(page.url()).pathname).toBe("/");
    await context.close();
  });

  test("crawlers are never redirected", async ({ browser }) => {
    const context = await browser.newContext({
      locale: "en-US",
      userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1)",
    });
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForTimeout(300);
    expect(new URL(page.url()).pathname).toBe("/");
    await context.close();
  });
});

test("carousel and lightbox work with the keyboard", async ({ page }) => {
  await presetLang(page, "es");
  await page.goto("/#publications");
  const carousel = page.getByRole("region", { name: "Fotos: CSCI 2025" });
  await carousel.scrollIntoViewIfNeeded();
  await expect(
    page.locator('astro-island:has([aria-label="Fotos: CSCI 2025"])'),
  ).not.toHaveAttribute("ssr", /.*/);
  const pos = carousel.getByTestId("gallery-position");
  await expect(pos).toHaveText("1 de 4");

  // Next / previous buttons
  await carousel.getByRole("button", { name: "Foto siguiente" }).click();
  await expect(pos).toHaveText("2 de 4");

  // Arrow keys inside the carousel
  await carousel.getByRole("button", { name: "Foto siguiente" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(pos).toHaveText("3 de 4");

  // Open the lightbox with Enter, navigate, close with Esc
  const opener = carousel.getByRole("button", { name: /^Ampliar foto/ });
  await opener.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Cerrar visor" })).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByText("2 de 4", { exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();

  // Portrait gallery (JCC) has 2 photos and uses object-fit: contain
  const jcc = page.getByRole("region", { name: "Fotos: JCC 2025" });
  await expect(jcc.getByTestId("gallery-position")).toHaveText("1 de 2");
  const fit = await jcc
    .locator("img")
    .first()
    .evaluate((el) => getComputedStyle(el).objectFit);
  expect(fit).toBe("contain");
});

test("Pareto panel has a replay button and an accessible description", async ({ page }) => {
  await presetLang(page, "es");
  await page.goto("/#experience");
  const figure = page.getByRole("img", { name: /NSGA-II/ });
  await figure.scrollIntoViewIfNeeded();
  await expect(figure).toBeVisible();
  await expect(page.getByRole("button", { name: "Repetir animación" })).toBeVisible();
  await expect(
    page.getByText("Ilustración, no resultados reales.", { exact: false }),
  ).toBeVisible();
});

test("Pareto panel shows the final state and no replay with reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce", locale: "es-CL" });
  const page = await context.newPage();
  await page.goto("/#experience");
  await page.getByRole("img", { name: /NSGA-II/ }).scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await expect(page.getByText("Generación 50/50")).toBeVisible();
  await expect(page.getByRole("button", { name: "Repetir animación" })).toHaveCount(0);
  await context.close();
});

test("copy buttons copy email and BibTeX", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await presetLang(page, "es");
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Copiar correo" }).click();
  await expect(page.locator("#status-email")).toHaveText("Correo copiado");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("nicopt220302@gmail.com");
  await page.getByRole("button", { name: "Citar" }).first().click();
  const bib = await page.evaluate(() => navigator.clipboard.readText());
  expect(bib).toContain("@inbook{Paz_Tralma_2026");
  expect(bib).toContain("10.1007/978-3-032-28457-0_26");
});

test("404 page is bilingual and not indexed", async ({ page }) => {
  await page.goto("/esta-pagina-no-existe");
  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
});

test("SEO files exist", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: https://nicopazt.github.io/sitemap-index.xml");
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap).toContain("https://nicopazt.github.io/en/");
  expect(sitemap).not.toContain("404");
  for (const lang of ["es", "en"])
    expect((await request.get(`/og/og-${lang}.png`)).status()).toBe(200);
});
