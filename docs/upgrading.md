# Upgrading from upstream

```sh
git remote add upstream https://github.com/acpdk/web-boilerplate.git
git fetch upstream
git merge upstream/main
pnpm install && pnpm check && pnpm build && pnpm e2e
```

Upstream never edits `src/app/`, `src/content/` or `public/` after the first release, so merges touch only core files. Read `CHANGELOG.md` for breaking changes: new `Site` fields and new core message keys surface as type errors.

If `deploy/Caddyfile` conflicts, keep your additions (CSP hosts, locale redirects) and take upstream's other changes.
