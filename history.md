# History

## 2026-11-12 — security review and hardening (branch `fix/security-hardening`)

Review found no serious hole (static bundle, no backend/forms/cookies/secrets). Fixed:

- **Headers**: added `public/_headers` (CSP, `frame-ancestors 'none'`, nosniff, Referrer-Policy,
  Permissions-Policy, COOP, HSTS with includeSubDomains). Netlify copies it to `dist/_headers`.
  CSP is `script-src 'self'`, so Cloudflare's injected inline bot-detection script
  (`/cdn-cgi/challenge-platform/...`) will be blocked and log one console violation. Harmless
  for rendering; if Cloudflare starts challenging visitors, turn off JS detections in the
  Cloudflare dashboard rather than adding `'unsafe-inline'`.
- **GPT Engineer leftovers**: removed `.gpt_engineer/` and its script tag (it screenshotted the
  page and posted to gptengineer.app when framed), `html-to-image`, the template README.
- **Dev server**: `vite.config.js` host `"::"` → `"localhost"`. `vite-books-plugin.js` now rejects
  non-loopback Host/Origin (403) and any non-empty book `url` that is not `https://` (400).
  Three books have `"url": ""`, so the check must allow falsy values.
- **Dependencies**: deleted all of `src/components/ui/` (nothing imported it; App.jsx only wrapped
  in unused Toaster/TooltipProvider/QueryClient) and ~45 packages. Upgraded vite 5→8,
  @vitejs/plugin-react 4→6, react-router-dom 6→7 (imports unchanged). `npm audit`: 25 → 0.
- **Fonts**: EB Garamond self-hosted via `@fontsource-variable/eb-garamond`; family name is now
  `"EB Garamond Variable"` in `src/index.css` and `tailwind.config.js`. No Google Fonts requests.
- **Build**: removed stale `bun.lockb` so Netlify installs from `package-lock.json`; added
  `.nvmrc` (22) because Vite 8 needs Node ≥ 20.19.

Verified: build passes; dist served locally with the `_headers` values renders /, /reading and an
essay in Chrome with no console errors and no third-party requests; curl tests of `/__books`
(evil Origin, rebinding Host, `javascript:` url, valid round trip leaves books.json unchanged).
`npm run lint` already failed before this work (233 errors, mostly unescaped quotes in essays).

Not done: GitHub branch protection on `main` (account setting, left to the owner).

## 2026-12-30 — plain redesign, writing synced to Inflection (branch `feat/plain-redesign`)

Owner asked for the site to look less Claude-made. The August letterpress design (cream paper,
EB Garamond, oxblood, letterspaced caps, hairlines, fleuron, staggered fade-in) was the problem.

- **Look**: white page, Helvetica/Arial, blue underlined links, left-aligned column. No webfonts,
  animation, nav bar or footer. Don't reintroduce the letterpress styling.
- **Copy**: the "just do things" paragraph is the owner's own (Dec 2024), so it stays.
- **Writing**: `src/components/Writing.jsx` lists everything bylined Jonatan on
  inflection.fund/writings (source: `/rss.xml`, `dc:creator`). Three feed items 404 under
  `/writings/`: Free power at high cost (link to Hard Futures Substack), Maritime Surveillance
  Economics and Economics of the Stratosphere (link to their dashboards).
- **Removed local essays**: Radical Aero and When LEO Fails are by Alexander Lange; Observations
  from Earth was a copy missing its cost table. All three 301 to Inflection in `public/_redirects`,
  as does `/digest` to `/`. The SVRGN Substack is now Hard Futures.
- **Address to Machine Offensive 2.0**: "February 15, 2024" was added by the gpt-engineer bot on
  2024-12-09. The text was committed 2024-12-08 and looks ahead to 2025, so now "December 2024".
- **European Fellowship**: subheadings and list had collapsed into paragraphs; now real markup.
- Dropped Digest, the EssayThree placeholder, Departure Mono, components.json and six unused
  packages. Added a not-found page (unknown URLs used to render blank).

Verified: build, all Writing links 200, pages checked in Chrome on the dev server incl. 375px.
Netlify redirects can only be checked once deployed. Lint still fails on unescaped quotes.

### Follow-up, same day: colour and structure

Owner found the plain version too simple and asked for prettier, and to drop European Fellowship.

- Deep sea blue (`sea` in `tailwind.config.js`), Familjen Grotesk (self-hosted, Stockholm foundry),
  headings in a left column, Writing grouped by year.
- `src/components/Wake.jsx` draws a Kelvin ship wake from the stationary-phase equations; it ties to
  the submarine-detection part of Observations from Earth. Static SVG, no animation.
- European Fellowship deleted; `/essays/two` redirects to `/`.

Colour then changed from sea blue to near-black (`ink`, #17191c), picked by the owner from cobalt,
spruce, buoy red and near-black. There is no separate accent colour now.
