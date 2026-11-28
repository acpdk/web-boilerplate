import type { APIRequestContext, Page } from "@playwright/test";

export async function sitemapPaths(request: APIRequestContext): Promise<string[]> {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1] ?? "").pathname);
}

// Legal pages are noindex and left out of the sitemap, so they are found through the footer.
export async function legalPaths(request: APIRequestContext): Promise<string[]> {
  const paths = new Set<string>();
  for (const home of ["/en/", "/es/"]) {
    const html = await (await request.get(home)).text();
    for (const match of html.matchAll(/href="(\/[a-z]{2}\/legal\/[^"]+)"/g)) {
      paths.add(match[1] ?? "");
    }
  }
  return [...paths];
}

export function watch(page: Page, origin: string) {
  const problems: string[] = [];
  const scripts: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      problems.push(`console ${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.origin !== origin && url.protocol !== "data:") {
      problems.push(`third-party request: ${request.url()}`);
    }
    if (request.resourceType() === "script") {
      scripts.push(request.url());
    }
  });
  return { problems, scripts };
}
