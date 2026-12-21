# Known debt

Limits and shortcuts the template still carries, each with the reason and the phase that removes it. A pull request that adds one records it here; a pull request that touches one fixes it when that is cheap.

An entry is **critical** when it can break a security guarantee, leak a secret or corrupt data; **blocking** when it stops changes from being checked or merged; everything else is **minor**. Critical entries come first, and no phase closes with one open.

The phases are those of making the four boilerplates public: **2** (CI in tiers like [adkos](https://github.com/adkosdev/adkos): `ci-fast`, `ci-full`, `nightly`, merge queue, one local command per tier, coverage) and **3** (release tags and the remaining quality tools).

| Debt | Class | Why | Phase |
|------|-------|-----|-------|
| `pnpm audit` ignores three moderate css-what advisories (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff) | Minor | css-what comes through `astro > svgo`, which parses only the selectors of the project's own SVGs at build time; the fixed 8.1.0 (2 December 2026) is younger than the 14-day `minimumReleaseAge`, and svgo still asks for css-what 7 | 2: drop the `auditConfig` entries once svgo accepts css-what 8.1, or override it after 16 December 2026 if the build still passes |
| TypeScript stays on 6 and Dependabot skips 7 | Minor | `astro check` refuses TypeScript 7 ("install TypeScript 6 instead") | 2: drop the `ignore` in `.github/dependabot.yml` and update once `@astrojs/check` supports TypeScript 7 |
| No merge queue | Minor | A pull request is tested on its own branch, not on top of the latest `main`, so two pull requests that pass alone can break `main` together | 2: turn on the merge queue in the `main` ruleset; both tiers already run on `merge_group` |
| Coverage counts only the files the unit tests load | Minor | Node's test runner does not report source files no test imports, so an untested module does not lower the figure | 3: a test per module in `src/lib` and `scripts`, or a coverage tool that lists every source file |
| `pnpm verify` leaves out the container image and the end-to-end suite | Minor | They need Docker and a browser, so they run only in `ci-full` | 3: a script that builds the image and runs the suite against it, as CI does |
| Dependabot does less than Renovate did: no lockfile maintenance, no updates of `.nvmrc` or of the `packageManager` pnpm version | Minor | Transitive dependencies, Node.js and pnpm are updated only by hand, a direct update or a security alert | 3: update Node.js and pnpm by hand |
| No release tags or release notes per version | Minor | Projects built on the template cannot pin or compare versions | 3: `v0.1.0` with its notes in `CHANGELOG.md` |
| `release` runs only after a merge | Minor | A pull request cannot run the publish steps, so a fault in registry login or push shows only on `main` | 3: a release dry run on pull requests that change `release.yml` |
