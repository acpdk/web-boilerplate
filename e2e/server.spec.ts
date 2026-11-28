import { expect, test } from "@playwright/test";
import { legalPaths } from "./support.ts";

test("pages carry the security headers", async ({ request }) => {
  const response = await request.get("/en/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).toContain("default-src 'none'");
  expect(headers["content-security-policy"]).toContain("script-src 'self';");
  expect(headers["content-security-policy"]).toContain("require-trusted-types-for 'script'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["cache-control"]).toBe("public, max-age=0, must-revalidate");
  expect(headers.server).toBeUndefined();
  expect(headers["set-cookie"]).toBeUndefined();
});

test("hashed assets are immutable and precompressed", async ({ page, request }) => {
  await page.goto("/en/");
  const href = await page.locator('link[rel="stylesheet"]').first().getAttribute("href");
  const response = await request.get(href ?? "", { headers: { "Accept-Encoding": "br" } });
  expect(response.headers()["cache-control"]).toBe("public, max-age=31536000, immutable");
  expect(response.headers()["content-encoding"]).toBe("br");
});

test("the root redirects by language", async ({ request }) => {
  const spanish = await request.get("/", { headers: { "Accept-Language": "es-ES,es;q=0.9" }, maxRedirects: 0 });
  expect(spanish.status()).toBe(302);
  expect(spanish.headers().location).toBe("/es/");
  expect(spanish.headers().vary).toBe("Accept-Language");
  const upper = await request.get("/", { headers: { "Accept-Language": "ES-es" }, maxRedirects: 0 });
  expect(upper.headers().location).toBe("/es/");
  const other = await request.get("/", { headers: { "Accept-Language": "de-DE" }, maxRedirects: 0 });
  expect(other.headers().location).toBe("/en/");
});

test("missing pages answer 404 in the visitor's language", async ({ page }) => {
  const response = await page.goto("/es/no-existe/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
});

test("a missing file of any type gets the HTML 404 page", async ({ request }) => {
  const response = await request.get("/en/missing.md");
  expect(response.status()).toBe(404);
  expect(response.headers()["content-type"]).toBe("text/html; charset=utf-8");
  expect(response.headers()["speculation-rules"]).toBeUndefined();
});

test("duplicate URLs redirect to the canonical one", async ({ request }) => {
  const index = await request.get("/en/blog/index.html", { maxRedirects: 0 });
  expect(index.status()).toBe(308);
  expect(index.headers().location).toBe("/en/blog/");
  const slash = await request.get("/en/blog", { maxRedirects: 0 });
  expect(slash.status()).toBe(308);
  expect(slash.headers().location).toBe("/en/blog/");
});

test("only GET and HEAD are accepted", async ({ request }) => {
  const response = await request.post("/en/", { data: "x" });
  expect(response.status()).toBe(405);
  expect(response.headers().allow).toBe("GET, HEAD");
});

test("machine-readable files have the right types", async ({ request }) => {
  const types: Record<string, string> = {
    "/robots.txt": "text/plain; charset=utf-8",
    "/llms.txt": "text/plain; charset=utf-8",
    "/llms-full.txt": "text/plain; charset=utf-8",
    "/sitemap.xml": "application/xml; charset=utf-8",
    "/.well-known/security.txt": "text/plain; charset=utf-8",
    "/en/blog/hello-world.md": "text/markdown; charset=utf-8",
    "/manifest.webmanifest": "application/manifest+json",
    "/speculation-rules.json": "application/speculationrules+json",
  };
  for (const [path, type] of Object.entries(types)) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toBe(type);
  }
});

test("legal pages are hidden from robots", async ({ page, request }) => {
  const paths = await legalPaths(request);
  expect(paths.length).toBeGreaterThanOrEqual(10);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const llms = await (await request.get("/llms.txt")).text();
  for (const path of paths) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    expect(response?.headers()["x-robots-tag"], path).toBe("noindex, nofollow, noarchive");
    await expect(page.locator('meta[name="robots"]'), path).toHaveAttribute("content", "noindex, nofollow");
    expect(sitemap, path).not.toContain(path);
    expect(llms, path).not.toContain(path);
  }
});
