import { test, expect, type Page, type ConsoleMessage } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const sections = [
  "about",
  "experience",
  "projects",
  "publications",
  "skills",
  "education",
  "recommendations",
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
      // Sections appear in the agreed order.
      const order = await page
        .locator("main section[id]")
        .evaluateAll((els) => els.map((e) => e.id));
      expect(order).toEqual(sections);
      await expect(page.locator("section#languages")).toHaveCount(0);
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
  // Same section ids in both languages, including the renamed #recommendations.
  await page.waitForLoadState("networkidle");
  await page.evaluate(() =>
    document.getElementById("recommendations")?.scrollIntoView({ behavior: "instant" }),
  );
  await page.waitForTimeout(300);
  await page.locator("[data-lang-switch]").dispatchEvent("click");
  await expect(page).toHaveURL(/\/#recommendations$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.goto("/en/");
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

test("language selector is always ES / EN and marks the current language", async ({ page }) => {
  for (const [path, lang] of [
    ["/", "es"],
    ["/en/", "en"],
  ] as const) {
    await presetLang(page, lang);
    await page.goto(path);
    const links = page.getByTestId("lang-switch").getByRole("link");
    await expect(links).toHaveText(["ES", "EN"]);
    const current = page.getByTestId("lang-switch").locator('[aria-current="page"]');
    await expect(current).toHaveText(lang.toUpperCase());
    await expect(page.locator("[data-lang-switch]")).toHaveCount(1);
  }
});

test("top bar has no monogram and links the six agreed sections", async ({ page }) => {
  await presetLang(page, "es");
  await page.goto("/");
  await expect(page.getByRole("banner")).not.toContainText("NPT");
  await expect(page.getByTestId("home-link")).toHaveText("Nicolás Paz Tralma");
  const nav = page.locator('header nav[aria-label="Secciones"]').first();
  const hrefs = await nav.locator("a").evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  expect(hrefs).toEqual([
    "#experience",
    "#projects",
    "#publications",
    "#skills",
    "#education",
    "#contact",
  ]);
});

test("Pareto panel sits in About with an icon-only replay button", async ({ page }) => {
  await presetLang(page, "es");
  await page.goto("/");
  const about = page.locator("section#about");
  const figure = about.getByRole("img", { name: /NSGA-II/ });
  await figure.scrollIntoViewIfNeeded();
  await expect(figure).toBeVisible();
  await expect(page.locator("section#experience").getByRole("img")).toHaveCount(0);
  await expect(about.getByText("NSGA-II · Ilustración")).toBeVisible();
  const replay = about.getByRole("button", { name: "Repetir animación" });
  await expect(replay).toBeVisible();
  await expect(replay).toHaveText("");
  const box = await replay.boundingBox();
  expect(box !== null && box.width >= 24 && box.height >= 24).toBe(true);
  // The illustration note is for screen readers only; no generation counter.
  await expect(about.locator("figcaption.sr-only")).toContainText(
    "Ilustración, no resultados reales.",
  );
  await expect(about.getByText(/Generación/)).toHaveCount(0);
  await replay.click();
});

test("Pareto panel shows the final state and no replay with reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: "reduce", locale: "es-CL" });
  const page = await context.newPage();
  await page.goto("/");
  const figure = page.locator("section#about").getByRole("img", { name: /NSGA-II/ });
  await figure.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  // Final state: the 11 front points are highlighted in ochre.
  await expect(figure.locator('circle[fill="var(--color-ochre)"]')).toHaveCount(11);
  await expect(page.getByRole("button", { name: "Repetir animación" })).toHaveCount(0);
  await context.close();
});

test("Email button copies the address and shows Copiado for about 2 s", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await presetLang(page, "es");
  await page.goto("/");
  const contact = page.locator("section#contact");
  // Located by attribute: its accessible name changes to "Copiado" after the click.
  const button = contact.locator("a[data-copy-email]");
  await expect(contact.getByRole("link", { name: "Correo" })).toHaveCount(1);
  await expect(button).toHaveAttribute("href", "mailto:nicopt220302@gmail.com");
  await expect(contact.getByRole("link")).toHaveText(["Correo", /LinkedIn/, /GitHub/]);
  await button.click();
  await expect(button).toHaveText("Copiado");
  await expect(button.locator("[aria-live]")).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("nicopt220302@gmail.com");
  await expect(button).toHaveText("Correo", { timeout: 4000 });
  expect(page.url()).not.toContain("mailto");
});

test("publications: side by side on desktop, one at a time with buttons on phones", async ({
  page,
}, testInfo) => {
  await presetLang(page, "es");
  await page.goto("/");
  const track = page.locator("[data-pub-track]");
  await track.scrollIntoViewIfNeeded();
  const cards = track.locator("[data-pub]");
  await expect(cards).toHaveCount(2);
  const rects = await cards.evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      return { top: r.top, h: r.height };
    }),
  );
  const [a, b] = rects;
  expect(a !== undefined && b !== undefined && Math.abs(a.h - b.h) < 1).toBe(true);
  const nav = page.locator("[data-pub-nav]");
  if (testInfo.project.name === "desktop") {
    expect(a !== undefined && b !== undefined && Math.abs(a.top - b.top) < 1).toBe(true);
    await expect(nav).toBeHidden();
  } else {
    await expect(nav).toBeVisible();
    await expect(nav.locator("[data-pub-position]")).toHaveText("1 de 2");
    const prev = nav.getByRole("button", { name: "Publicación anterior" });
    const next = nav.getByRole("button", { name: "Publicación siguiente" });
    await expect(prev).toHaveAttribute("aria-disabled", "true");
    await next.click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
    await expect(next).toHaveAttribute("aria-disabled", "true");
    await expect(next).toBeFocused();
  }
  // Same photo frame in every post.
  const ratios = await page
    .locator(".gallery > div:first-child")
    .evaluateAll((els) => els.map((e) => (e.clientWidth / e.clientHeight).toFixed(2)));
  expect(new Set(ratios).size).toBe(1);
});

test("publication buttons jump without smooth scrolling under reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    locale: "es-CL",
    viewport: { width: 375, height: 812 },
  });
  const page = await context.newPage();
  await page.goto("/");
  const track = page.locator("[data-pub-track]");
  await track.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Publicación siguiente" }).click();
  // Without smooth scrolling the position is final right after the click.
  const left = await track.evaluate((el) => el.scrollLeft);
  expect(left).toBeGreaterThan(100);
  await context.close();
});

test("Cite button copies the BibTeX", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "clipboard permissions are Chromium-only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await presetLang(page, "es");
  await page.goto("/#publications");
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

test("no horizontal page scroll on narrow phones", async ({ browser }) => {
  for (const width of [360, 375]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, locale: "es-CL" });
    const page = await context.newPage();
    for (const path of ["/", "/en/"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
    await context.close();
  }
});

test("the name in the top bar links to the top of the page (404: to the home page)", async ({
  page,
}) => {
  for (const [path, lang] of [
    ["/", "es"],
    ["/en/", "en"],
  ] as const) {
    await presetLang(page, lang);
    await page.goto(path);
    const home = page.getByTestId("home-link");
    await expect(home).toHaveText("Nicolás Paz Tralma");
    await expect(home).toHaveAttribute("href", "#top");
    await page.evaluate(() =>
      document.getElementById("education")?.scrollIntoView({ behavior: "instant" }),
    );
    await home.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
  await page.goto("/esta-pagina-no-existe");
  await expect(page.getByTestId("home-link")).toHaveAttribute("href", "/");
});

test("section titles stay visible below the sticky bar when entering by a link", async ({
  page,
}) => {
  // Smooth scrolling settles after a moment, so poll until the title sits below the bar.
  const titleBelowBar = async (id: string) => {
    await page.waitForLoadState("networkidle");
    await expect
      .poll(
        () =>
          page.evaluate((sectionId) => {
            const bar = document.querySelector("header")!.getBoundingClientRect();
            const title = document.getElementById(`${sectionId}-title`)!.getBoundingClientRect();
            return title.top >= bar.bottom && title.bottom <= window.innerHeight;
          }, id),
        { timeout: 4000 },
      )
      .toBe(true);
    return true;
  };
  await presetLang(page, "es");
  for (const path of [
    "/#experience",
    "/#recommendations",
    "/en/#experience",
    "/en/#recommendations",
  ]) {
    await page.goto(path);
    expect(await titleBelowBar(path.split("#")[1]!), path).toBe(true);
  }
  // After switching language from a section
  await page.goto("/#experience");
  await page.waitForLoadState("networkidle");
  await page.locator("[data-lang-switch]").dispatchEvent("click");
  await expect(page).toHaveURL(/\/en\/#experience$/);
  expect(await titleBelowBar("experience")).toBe(true);
});

test("publications counter is hidden on desktop when both posts are visible", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "desktop layout only");
  await presetLang(page, "es");
  await page.goto("/");
  await page.locator("[data-pub-track]").scrollIntoViewIfNeeded();
  await expect(page.locator("[data-pub-position]")).toBeHidden();
});

test("project and publication event lines use Chivo Mono like the Experience date line", async ({
  page,
}) => {
  for (const path of ["/", "/en/"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const pick = (e: Element) => {
        const c = getComputedStyle(e);
        return [c.fontFamily, c.fontWeight, c.fontSize, c.color].join("|");
      };
      const exp = document.querySelector("#experience .mono-label.tabular")!;
      const lines = [...document.querySelectorAll('[data-testid="project-period"]')];
      const events = [...document.querySelectorAll('[data-testid="pub-event"]')];
      const times = events.map((e) => e.querySelector("time")).filter((e) => e !== null);
      return {
        count: lines.length,
        events: events.length,
        times: times.length,
        eventLines: [...events, ...times].map(pick),
        eventClasses: events.map((e) => e.className),
        exp: pick(exp),
        lines: lines.map(pick),
        loaded: document.fonts.check('400 13px "Chivo Mono"'),
      };
    });
    expect(r.count, path).toBe(3);
    expect(r.exp, path).toMatch(/^"Chivo Mono"/);
    for (const l of r.lines) expect(l, path).toBe(r.exp);
    expect(r.events, path).toBe(2);
    expect(r.times, path).toBe(2);
    for (const l of r.eventLines) expect(l, path).toBe(r.exp);
    for (const c of r.eventClasses) expect(c, path).toBe("mono-label tabular");
    expect(r.loaded, path).toBe(true);
  }
});

test("smooth scrolling is off with reduced motion, in CSS and in the JS scrolls", async ({
  browser,
}) => {
  const settle = (page: import("@playwright/test").Page) => page.waitForTimeout(700);

  // Sanity check: without the preference the page does scroll smoothly.
  const normal = await browser.newContext({ reducedMotion: "no-preference", locale: "es-CL" });
  const n = await normal.newPage();
  await n.goto("/");
  expect(await n.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    "smooth",
  );
  await normal.close();

  const context = await browser.newContext({
    reducedMotion: "reduce",
    locale: "es-CL",
    viewport: { width: 375, height: 812 },
  });
  const page = await context.newPage();
  await page.goto("/");

  // CSS: no element on the page scrolls smoothly.
  const smooth = await page.evaluate(
    () =>
      [document.documentElement, ...document.querySelectorAll("body *")].filter(
        (e) => getComputedStyle(e).scrollBehavior === "smooth",
      ).length,
  );
  expect(smooth).toBe(0);

  // Anchor link: the name in the bar jumps to the top at once.
  await page.evaluate(() => window.scrollTo(0, 3000));
  await page.getByTestId("home-link").click();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  // JS: the publications "next" button also brings the lane back into view
  // (scrollBy + scrollIntoView); both must land at once.
  const track = page.locator("[data-pub-track]");
  await page.evaluate(() => {
    const t = document.querySelector("[data-pub-track]")!;
    window.scrollTo(0, window.scrollY + t.getBoundingClientRect().top + 300);
  });
  expect(await track.evaluate((el) => el.getBoundingClientRect().top)).toBeLessThan(0);
  await page.getByRole("button", { name: "Publicación siguiente" }).click();
  const now = await track.evaluate((el) => [el.scrollLeft, window.scrollY]);
  await settle(page);
  const later = await track.evaluate((el) => [el.scrollLeft, window.scrollY]);
  expect(now[0]).toBeGreaterThan(100);
  expect(now).toEqual(later);
  expect(await track.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(0);
  await context.close();
});

test("at 360 px no part of a '·' line breaks inside and no row starts with '·'", async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  for (const path of ["/", "/en/"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const lines = [
        ...document.querySelectorAll('[data-testid="pub-event"], [data-testid="project-period"]'),
      ];
      const broken: string[] = [];
      const badRows: string[] = [];
      for (const line of lines) {
        // Group the characters by rendered row and look at how each row starts.
        const rows = new Map<number, string>();
        const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode as Text;
          for (let i = 0; i < node.length; i++) {
            const range = document.createRange();
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const rect = range.getClientRects()[0];
            if (!rect) continue;
            const top = [...rows.keys()].find((t) => Math.abs(t - rect.top) < 4) ?? rect.top;
            rows.set(top, (rows.get(top) ?? "") + node.data[i]);
          }
        }
        const norm = (t: string) => t.replace(/\s+/g, " ").trim();
        const rendered = [...rows.values()].map(norm);
        for (const row of rendered) if (row.startsWith("·")) badRows.push(row);
        // Each part (text between separators) must sit whole on one rendered row.
        for (const part of norm(line.textContent!).split(/\s*·\s*/)) {
          if (!rendered.some((row) => row.includes(part))) broken.push(part);
        }
      }
      // A part longer than the line still wraps inside instead of overflowing.
      const part = document.querySelector('[data-testid="pub-event"] .line-part');
      let longWraps = false;
      if (part?.firstChild) {
        const card = part.closest("article")!.getBoundingClientRect();
        part.firstChild.textContent = "Very long conference name ".repeat(4);
        const long = part.getBoundingClientRect();
        longWraps = long.height > 20 && long.right <= card.right + 0.5;
      }
      return {
        count: lines.length,
        broken,
        badRows,
        longWraps,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    expect(r.count, path).toBe(5);
    expect(r.broken, path).toEqual([]);
    expect(r.badRows, path).toEqual([]);
    expect(r.longWraps, path).toBe(true);
    expect(r.overflow, path).toBe(0);
  }
  await context.close();
});
