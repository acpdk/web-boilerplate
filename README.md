# Web Boilerplate

Static public website for products built on [`backend-boilerplate`](https://github.com/acpdk/backend-boilerplate) and [`frontend-boilerplate`](https://github.com/acpdk/frontend-boilerplate), designed with the DK system from [`diseno-base`](https://github.com/acpdk/diseno-base). Astro generates plain HTML at build time; a hardened Caddy container serves it from the same VPS behind its own Cloudflare Tunnel. No cookies, no trackers, no JavaScript by default. Design and rationale: [PLAN.md](PLAN.md).

It ships the home page, a bilingual blog, legal pages for an EU operator (legal notice, privacy, cookies, terms, accessibility), SEO files (canonical, `hreflang`, sitemap, JSON-LD, Open Graph), files for answer engines (`llms.txt`, Markdown twins, content signals, TDM opt-out) and an opt-in consent manager that honours Global Privacy Control.

## Layout

| Path | Purpose |
|---|---|
| `src/app/` | Product-owned: `site.ts` (brand, company, AI and consent policy), messages, home page |
| `src/dk/` | Exact copy of the DK tokens, kit and fonts, pinned in `dk.lock`. Never edit it: run `scripts/dk-sync.sh <diseno-base>` |
| `src/content/` | Product-owned: blog posts and legal texts, one folder per locale |
| `src/core/` | i18n, SEO, consent, layout components |
| `src/pages/` | Routes and generated files (`robots.txt`, `sitemap.xml`, `llms.txt`, …) |
| `scripts/` | Build verification (CSP, SEO, links, budgets) and precompression |
| `deploy/` | Caddyfile, compose stack and tunnel config for the VPS |

## Development

Requirements: Node.js 26 (`.nvmrc`), pnpm 12, and Caddy 2.11 for `pnpm preview`.

```sh
pnpm install
pnpm dev
```

| Script | Does |
|---|---|
| `pnpm dev` | Astro dev server on `http://localhost:4321` |
| `pnpm check` | Biome, `astro check`, unit tests |
| `pnpm build` | Static build, `verify-dist` (CSP, third parties, SEO, links, sitemap, budgets), precompression |
| `pnpm preview` | Caddy with the production `deploy/Caddyfile` serving `dist/` |
| `pnpm e2e` | Playwright and axe against `pnpm preview` (or `BASE_URL`) |
| `pnpm verify` | What CI runs without Docker, except `zizmor`: `check`, `build` with the CI variables, `coverage` and `pnpm audit` |
| `pnpm coverage` | Unit tests with coverage; fails under 90% of lines, 85% of branches or 90% of functions |
| `pnpm brand` | Regenerates the favicon, app icons and social image from `site.ts` with the DK seal and fonts |

Build variables: `SITE_ORIGIN` (e.g. `https://www.example.com`), `APP_ORIGIN` (e.g. `https://app.example.com`), `SITE_INDEXABLE` (`true` only in production).

## Guides

- [Content, pages and translations](docs/content.md)
- [Deployment on the VPS and Cloudflare](docs/deployment.md)
- [Upgrading from upstream](docs/upgrading.md)

## Security notes

- Strict CSP without `'unsafe-inline'` and with `trusted-types 'none'`. The build fails on inline scripts or styles, event handlers and third-party resources; the end-to-end suite fails on any CSP violation.
- Disable Cloudflare features that inject scripts (email obfuscation, Rocket Loader, automatic Web Analytics, Bot Fight Mode JavaScript detections); see `docs/deployment.md`.
- Dependencies are adopted only after 14 days (60 for majors). No install scripts run.
- Legal pages are templates: have them reviewed for your company and jurisdiction.

## Continuous integration

CI runs in two tiers on GitHub-hosted runners. Every job is a required check on `main`.

| Tier | When | What it runs |
|------|------|--------------|
| `ci-fast` | every pull request to `main` and the merge queue | Biome, `astro check`, unit tests and the static build (`check`), and gitleaks over the history (`secrets`) |
| `ci-full` | every pull request to `main`, the merge queue and every night | the container image with its Caddy configuration and end-to-end tests, `pnpm audit` and `zizmor`, and test coverage (`pnpm coverage`) |

The nightly run checks `main` against new advisories and base images even when nothing changed.

`ci-fast` runs the checks with the deploy variables empty, as GitHub leaves them when they are not set, so the checks never depend on them. `release` publishes the image after each push to `main` (staging) and each `v*` tag (production); it first checks the variables of that GitHub environment and stops with a message naming the one that is missing or malformed. While staging has none of them set, it publishes nothing and passes, so a project fresh from the template stays green until it has somewhere to deploy.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues privately, as [SECURITY.md](SECURITY.md) explains. Known limits and shortcuts are listed in [docs/debt.md](docs/debt.md).

## License

MIT, see [LICENSE](LICENSE).
