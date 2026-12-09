import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const SITE = "https://designsystem.sameeracharya.com.np";
const sitemap = execFileSync("curl", ["-sf", `${BASE}/sitemap.xml`], { encoding: "utf8" });
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
// The Avatar demo loads a missing image on purpose to show the initials fallback.
const EXPECTED_404 = ["/avatars/does-not-exist.png"];
const slug = (route: string) => (route === "/" ? "home" : route.slice(1).replace(/\//g, "__"));

for (const route of routes) {
  test(route, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && !m.text().startsWith("Failed to load resource") && errors.push(m.text()));
    page.on("response", (r) => r.status() >= 400 && !EXPECTED_404.includes(new URL(r.url()).pathname) && errors.push(`${r.status()} ${r.url()}`));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(route, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);

    // Rendered SEO output: title, meta, canonical, JSON-LD and the heading outline.
    const head = await page.evaluate(() =>
      [
        `title: ${document.title}`,
        ...[...document.head.querySelectorAll("meta[name], meta[property], link[rel=canonical], link[rel=icon], link[rel=manifest], link[rel=apple-touch-icon]")].map((e) => e.outerHTML),
        ...[...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
        ...[...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => `${h.tagName}: ${h.textContent?.trim().slice(0, 80)}`),
      ].join("\n"),
    );
    if (info.project.name === "desktop") expect(head).toMatchSnapshot(`${slug(route)}.head.txt`);

    await expect(page).toHaveScreenshot(`${slug(route)}.png`, { fullPage: true, timeout: 30_000 });
    expect(errors, "console errors").toEqual([]);
  });
}
