import type { APIRoute } from "astro";
import { site } from "#src/app/site.ts";
import { defaultLocale } from "#src/core/i18n/locales.ts";
import { messages } from "#src/core/i18n/messages.ts";
import { localePath } from "#src/core/seo/urls.ts";

export const GET: APIRoute = () =>
  Response.json(
    {
      name: site.name,
      short_name: site.name,
      description: messages(defaultLocale).product_description,
      start_url: localePath(defaultLocale),
      display: "browser",
      theme_color: site.themeColor,
      background_color: "#ffffff",
      icons: [
        { src: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
        { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
