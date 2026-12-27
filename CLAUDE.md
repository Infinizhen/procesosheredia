# procesosheredia — project guide

Website for the music artist **Antonio Procesos Heredia** (procesosheredia.com).
A **static SPA, no backend**, in **six languages** (es / ca / gl / eu / en / ja). SEO & AI readability via rich
static metadata + JSON-LD (full SSG was evaluated and **deferred** — see "Status & next steps").

## Core principle: Test-Driven Development (TDD)

We work **test-first**. For any task with observable behavior or a contract:

1. **Red** — write the test(s) describing the desired behavior; watch them fail.
2. **Green** — write the minimum code to make them pass.
3. **Refactor** — clean up with the tests green.

Rules:

- **Test-first whenever there is behavior, logic, or a contract.** Do NOT force tests on
  purely visual/styling tweaks or volatile copy (see "What we test"). Use judgment — this
  is the "when it's reasonable" rule.
- **Bugs:** first write a failing test that reproduces the bug, then fix it. It stays as a
  regression guard.
- The tests below are exactly what must pass to deploy to production (see the gate).

## Test layers (the suites)

Fast → slow. The full gate below is wired (foundations complete).

| Layer         | Tool                                                         | Covers                                                   | Status |
| ------------- | ------------------------------------------------------------ | -------------------------------------------------------- | ------ |
| Static        | ESLint + Prettier                                            | code quality, format                                     | ✅     |
| Types         | `tsc`                                                        | type safety                                              | ✅     |
| Unit          | Vitest                                                       | pure logic in `src/lib`, hooks, helpers                  | ✅     |
| Component     | Vitest + React Testing Library + user-event                  | UI behavior: render, interaction, states (the bulk)      | ✅     |
| Accessibility | `axe-core` (component, jsdom) + `@axe-core/playwright` (E2E) | automated WCAG 2.x AA + 2.2 AA checks                    | ✅     |
| E2E           | Playwright (Chromium)                                        | critical journeys in a real browser                      | ✅     |
| Standards     | Lighthouse CI                                                | min scores for A11y / SEO / Best-practices / Performance | ✅     |

In component & E2E tests, **query by role / accessible name** (`getByRole`). Tests behavior,
not implementation, and enforces accessibility for free.

## What we test — and what we don't

- ✅ **Test (test-first):** logic & data (formatters, parsers, hooks), component behavior
  (clicks, forms, conditional/empty/error states), routing & navigation,
  integration/contracts (any future serverless function — e.g. a contact form),
  accessibility, and regressions.
- 🟡 **Don't force / light-touch:** pure styling; frequently-changing copy (assert a heading
  _exists_, not its exact words); third-party embeds (assert the Spotify player _mounts_,
  not its internals); trivial presentational markup ("renders without crashing" is enough).

## Standards we commit to

- **Accessibility:** WCAG 2.x AA. Semantic HTML, landmarks/roles, labels, keyboard
  operability, focus order, contrast. Enforced by axe (component & E2E, incl. WCAG 2.2 AA
  target-size) + the Lighthouse a11y score. (No `eslint-plugin-jsx-a11y` — it doesn't support
  ESLint 10; axe + Lighthouse cover a11y. Don't re-add it.)
- **Machine / crawler / AI readability:** per-language document metadata via **React 19
  document metadata** (rendered by `src/components/Seo.tsx`): localized `<title>` +
  description, **JSON-LD (`MusicGroup`)**, Open Graph/Twitter tags, a canonical URL +
  `hreflang` alternates, a generated `sitemap.xml`, and an allow-all `robots.txt`. It's a
  client-rendered SPA: JS-capable crawlers (Googlebot) get the full per-language set; no-JS
  social scrapers fall back to the language-neutral defaults in `index.html`.
- **AI policy — fully OPEN:** AI crawlers may read, cite, and train. `robots.txt` is
  allow-all and **managed in this repo** (Cloudflare's managed robots.txt is disabled).
  Do not reintroduce AI disallows.

## Project structure

```
src/
  routes/      page components (one per route)
  components/  reusable UI
  lib/         pure logic / helpers (easiest to unit-test)
  content/     long-form copy (legal text)
  hooks/       custom hooks
  test/        test setup, helpers, fixtures
  App.tsx · main.tsx
e2e/           Playwright specs
public/        static assets · _redirects · robots.txt   (sitemap.xml is generated → dist/)
```

- **Colocate tests:** `Foo.tsx` + `Foo.test.tsx`.
- **Test behavior, not implementation.**

## Commands

| Command                           | What it does                                              |
| --------------------------------- | --------------------------------------------------------- |
| `npm run dev`                     | Dev server (HMR)                                          |
| `npm run build`                   | Typecheck + production build to `dist/` (+ `sitemap.xml`) |
| `npm run preview`                 | Serve the built `dist/` on `:4173`                        |
| `npm run lint`                    | ESLint (flat config)                                      |
| `npm run typecheck`               | `tsc -b`                                                  |
| `npm run test`                    | Unit + component (Vitest)                                 |
| `npm run test:e2e`                | E2E + a11y (Playwright) against the build                 |
| `npm run test:lighthouse`         | Lighthouse thresholds (a11y/SEO/best-practices/perf)      |
| `npm run format` / `format:check` | Prettier                                                  |

## CI/CD — the gate (do not weaken)

`.github/workflows/ci.yml`, on every push, in order:
**lint → typecheck → unit/component → build → E2E (+ axe) → Lighthouse thresholds.**
If anything fails, it STOPS.

**Production deploys ONLY when every check is green AND the branch is `main`** — shipping the
exact `dist/` that passed the suite, to **Cloudflare Pages** via `cloudflare/wrangler-action`.
Secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## Git workflow

- **`main` = production** (every green push deploys). **`development` = working branch.**
  Build on `development`; merge to `main` to release.
- Push to the **personal** GitHub account **`Infinizhen`** (remote embeds the username:
  `https://Infinizhen@github.com/Infinizhen/procesosheredia.git`). Never the work account.
- Conventions: Prettier (no semicolons, single quotes), ESLint flat config, **LF** endings.

## Hosting & DNS (handle with care)

- **Cloudflare Pages** (project `procesosheredia`). SPA fallback via `public/_redirects`.
- DNS on **Cloudflare**, **DNSSEC enabled**. **Email stays at Nominalia** (`MX → mail.nominalia.com`).
- ⚠️ **Never modify/delete the email DNS records** (MX, SPF TXT, and the `autoconfig` /
  `pop` / `authsmtp` / `_autodiscover` entries). Breaking them breaks the owner's email.
- `www → apex` canonical 301 is a Cloudflare **Single Redirect** rule (zone-level).

## Internationalization (i18n)

- Six languages: **es-ES** (the original), **ca-ES**, **gl-ES**, **eu-ES**, **en-US**, **ja**
  (`react-i18next`; strings in `src/i18n/resources/`). The list lives in `src/i18n/locales.ts`; a new
  one also needs its texts here, in `src/content/legal.ts` and in `src/portones/`, plus a `Flag`.
- Catalan, Galician and Basque are translated **from the Spanish**, not from the English.
- Dates in ca / gl / eu are written by hand in `formatReleaseDate`: Chrome has no Galician or Basque
  in `Intl` and would show another language without warning.
- URLs are **prefixed**: `/es`, `/ca`, `/gl`, `/eu`, `/en`, `/ja` (+ `/es/releases`, `/es/releases/:slug`, `/es/bio`,
  …). Bare `/` autodetects the visitor's language and redirects; **fallback is English** (`/en`).
  `/portones` does the same: it's the address shown at the end of the Glutamato videoclip, so keep it working.
- Per-page `<html lang>`, accessible language switcher with `hreflang`, language driven by the
  URL — see `src/routes/LangLayout.tsx`, `src/routes/RootRedirect.tsx`, `src/i18n/`.

## Status & next steps (handoff 2026-05-30)

Working branch **`development`** (prod = `main`, in sync); everything green in CI and **live in
production**.

**Done & deployed:** DNS → Cloudflare (email intact at Nominalia, DNSSEC on), Pages +
test-gated CI/CD, custom domain (apex + `www`→apex 301), accessibility (axe component + E2E
incl. WCAG 2.2 AA target-size) + **Lighthouse CI** gate (`lighthouserc.cjs`), **i18n**
(six languages), **SEO** (React 19 metadata via `src/components/Seo.tsx`, JSON-LD `MusicGroup`,
generated `sitemap.xml`, allow-all `robots.txt`), the **dark / charcoal / brutalist redesign**
(self-hosted fonts Aguafina/Alike/Wallpoet — see `DESIGN.md`), the **Spotify player**
(privacy-friendly click-to-load facade), a **Biografía** section, a footer (social:
Spotify/Instagram/TikTok + bot-protected email + flag language switcher), and the **legal**
Privacy & Cookies page (`src/routes/Privacy.tsx`, content in `src/content/legal.ts`).

**Current state (release-driven):** the **header nav is back** (Inicio · Lanzamientos ·
Biografía · Jardín). **Home `/`** is a promo landing for the current **featured release**, drawn by
`HomeFeature`: a bespoke home per release (`GlutamatoFeature` now, `PaquitaFeature` before) or the
two-column `DefaultFeature`, compact so the footer stays reachable on desktop. **`/releases`** is a wide "track-select" stage: numbered cover tiles
that **tilt in 3D toward the pointer** (`TiltCover` + `useTilt`); released ones open a detail
page, upcoming ones render as a desaturated "locked" tile. **`/releases/:slug`** is the
per-release page — a **wide, brutalist hero** (large tilting cover + big title block + album
player). Below, under a big **LETRA** marker: a **single** shows its lyrics in full (two-column
on desktop); an **EP/album** shows a `Tracklist` (an accessible tablist "track select" — numbered
songs beside the selected song's lyrics, arrow-key nav; lyric-less tracks are tagged instrumental).
A release with **`spotifyAlbumId: null` is "upcoming"** (`isUpcoming`): "Próximamente" badge, no
player, its date only if `date` isn't `null`, and the smart link reads "pre-save".
**`/bio`** is what Home used to be (artist name hero + artist player) — still a
**placeholder** awaiting real copy (plan: when the bio is written, that layout becomes the bio).
Releases are a **single source of truth in `src/lib/releases.ts`** (slug, title, date,
`spotifyAlbumId|null`, cover, kind, `featured`, and **either** `lyrics` for a single **or**
`tracks: {title, lyrics?}[]` for an EP/album); covers in `public/covers/` (optimized ~1000px).
The **`og:image`** (`public/og-glutamato.jpg`, 1200×630, the current album; **new image = new file
name**, social apps cache by URL) ships and is advertised site-wide. The site is
**installable (PWA-lite)**: a `site.webmanifest` + full icon set (incl. maskable Android icons),
so "Add to Home screen" opens it standalone with the pixel-guitar icon.

**`/garden`** is a **zen generative toy** — a canvas of pixel "lilies" with continuous-age colour
(white→crimson→ash), a self-sustaining cellular automaton with an anti-crowding brake, a floating
icon control bar (play/pause · scatter · clear · `0.5/1/2/4×` speed · fullscreen), live meters,
and a real **fullscreen** mode (grid re-sized to resolution). It's the **only** canvas in the
site; `noindex`; reduced-motion shows a static frame. Logic is a pure, unit-tested automaton in
`src/lib/garden.ts` (state in `useGarden` + `TiltCover`-style progressive enhancement). "Clear"
deliberately leaves the garden **dormant** (won't auto-revive) until the user plants — so the
button reads as a real clear, not a glitch.

**`/portones`** ("Portones 4095") is the album **"Glutamato, el mono sódico"** as a computer: a
full-screen retro-futurist desktop, outside `LangLayout`, `noindex`, lazy-loaded and linked
from the nav ("Cortijo") and the album's page (`toy` in `releases.ts`,
drawn by `ToyLink` as a monitor that switches itself on). All in `src/portones/`: `desk.ts` (pure, unit-tested reducer: windows, users,
plot), `copy.ts` + `copy.<lang>.ts` (every word, per language; song titles and lyrics stay
in Spanish), `pixels.ts` (icons as text), `photos.ts` + `manu/` (Manu's twelve photos),
`antonio/` (his six, plus the seven of Paquita's audition in `casting/`, named by the camera) and
`criatura/` (seven of the monkey, next to Antonio's diary in Proyectos > "investigación criatura", told
in earnest). All made with AI and said so in each folder; aged on purpose, so never recompress or
enlarge them. **How the audition went is not told
anywhere, on purpose** (a test guards it).
The wallpaper is generated by `node scripts/portones-wallpaper.mjs`; `Sky.tsx` makes some of its stars
twinkle (`stars.ts`, in the wallpaper's pixels: an E2E checks them against the drawing). The coupon
and the wanted poster **really print** (one A4 page each, covered by E2E; the poster from its own clean
copy, fetched only then). Nothing is stored or sent; the diary login has no
right answer. `prompt.txt` keeps its typos **on purpose**.

**The plot:** nobody can die, so nothing shuts down. `cortijo.exe` is a game against the god of time
(`cortijo.ts`, a pure fixed-step simulation; `scene.ts` paints it; `sounds.ts` + `song.ts` play a
chip version of the album's 9th song, in time with it). You loop in one verse; stomped clocks
lengthen it and leave bones to climb. A bot in `cortijo.test.ts` proves the level can be finished and
never dead-ends: **run it after touching `ROUTE` or the physics**. Winning gives the adapter, the
upgrade manager then offers _death_, and applying it ends at the album page. `?adaptador` skips
the game on the dev server.

**Next:** the album **"Glutamato, el mono sódico"** (11 tracks) comes out on **2027-01-15** and is
already the featured release, with its own home (`GlutamatoFeature`). On release day, all in
`releases.ts`: set its `spotifyAlbumId` and `smartLink` (a pre-save link can go in before); the
home and its page switch from the date to the player by themselves. Further releases are just new
array entries.

**Key decisions:** SSG dropped (React 19 metadata is enough; Google renders JS). AI **fully
OPEN** (allow-all robots; do not re-enable Cloudflare's managed robots.txt). No
`eslint-plugin-jsx-a11y` (no ESLint 10 support; axe + Lighthouse cover a11y). **Legal =
minimal**: Privacy+Cookies only (no Aviso Legal), identified by the **artist name + email**
— never the owner's real name/DNI/address; **no cookie banner** (the facade means no
non-essential cookies load without user action). Push to **`Infinizhen`**.
