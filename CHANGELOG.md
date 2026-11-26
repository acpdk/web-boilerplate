# Changelog

Breaking changes to `src/core/` exports, `Site` fields, message keys or URLs are listed here with a migration note.

## 0.1.0 — 2026-11-26

- Static Astro 7 site with `en` and `es`, home, blog and legal pages.
- Caddy image on the shared distroless base; compose stack and tunnel for `www` and the apex.
- SEO: canonical, `hreflang` with `x-default`, sitemap, JSON-LD, Open Graph.
- Answer engines: `llms.txt`, `llms-full.txt`, Markdown twins, content signals, TDMRep.
- Privacy: no cookies; opt-in consent manager with GPC, off by default.
- Build verification, unit tests and Playwright/axe end-to-end tests against the real server.
