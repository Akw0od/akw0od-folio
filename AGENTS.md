# AGENTS.md — rules for coding agents

## Toolchain & commands

- **No package manager.** There is no `package.json`; do not add one for the site itself. Runtime deps are pinned CDN URLs inside `index.html`.
- Serve: `python3 -m http.server 4174` (from repo root). Any static server is fine.
- Deploy: `npx vercel deploy --prod --yes` (project already linked via `.vercel/project.json`; requires a logged-in Vercel CLI).
- Screenshot/interaction testing: Playwright via `npx`, launch with `chromium.launch({ channel: 'chrome' })` (system Chrome; playwright browsers are not downloaded).

## Architecture constraints

1. **Single file is the architecture.** All CSS/HTML/JS lives in `index.html`. Do not split into modules, do not introduce a bundler/framework. Keep the three zones (style / markup / script) and their `/* ============ NAME ============ */` section comments intact.
2. **Five-act order is the product**: HELLO → WORKS → HOW I SHIP → OFF DUTY → CONTACT. New content must be assigned to an act; do not append orphan rows.
3. **Design system**: bone/ink/IKB only (`--accent #1f3fd8` is the single accent; purple/red exist only inside game sprites). No purple gradients, no dark-neon panels, no emoji-as-icons, ≤2 em-dashes in copy. Grid spans via `.s2–.s12`; same-row cells must stretch equal-height.
4. **Art is code**: new imagery should be char-matrix pixel sprites, generated SVG geometry, or real product screenshots (compressed JPEG ≤400KB, `loading="lazy"`). Never hand-draw faces/organic shapes in SVG.
5. **Bilingual invariant**: every user-visible string needs a `data-i` key with entries in BOTH `I18N.zh` and `I18N.en` (dynamic strings: check `LANG` at use time). A change touching only one language is incomplete.

## Editing safety (this file has bitten agents before)

- Prefer exact-string `Edit` operations. For bulk Python rewrites: anchor `start` on a **unique** string and compute `end` with `s.index(needle, start)` — section names repeat between CSS and JS zones (a collision once duplicated half the file).
- After any scripted rewrite, assert: `<body>` count == 1, target section comment count == 1, file ~2,200 lines (±15%).
- `const` declarations are top-level in one shared script scope — duplicating a block causes a page-killing redeclaration SyntaxError.

## Testing requirements (definition of "verified")

No unit tests. Verification = Playwright smoke run against localhost:
1. Load with `pageerror` + console-error listeners → **must be zero**.
2. Network listener → zero 4xx/5xx asset requests.
3. Exercise whatever you touched (hover a work row for TV zap, click a card flip, run the game a few seconds, open the receipt).
4. Screenshot the affected area and eyeball it.
Historic scripts to copy from live in the session scratchpad pattern: viewport 1440×900, `waitUntil:'domcontentloaded'` + explicit waits (never rely on `networkidle`; fonts/CDN make it flaky).

## Database migrations

N/A — there is no database. Do not add one. Persistent state is `localStorage` only (`folio-lang`, `squad-best`).

## Security rules

- Static site: never add third-party `<script>` beyond the three pinned CDNs without explicit owner approval.
- The public email in `mailto:` links is intentional; do not add forms, analytics, or trackers.
- Never commit `.env.local` (gitignored; contains a Vercel CLI OIDC token) or anything under `.vercel/` beyond what is already tracked.
- External links opened via `window.open(..., '_blank', 'noopener')` — keep `noopener`.

## Files not to change casually

- `.vercel/project.json` — deployment identity; editing breaks deploys.
- `assets/*.jpg` filenames — referenced by exact name in `index.html` (TV `<img>`s + OG tag).
- The `PX` palette object and sprite char-matrices — game & deck share them; renaming keys breaks multiple modules.
- `I18N` key names — receipt/dynamic code reads specific keys (`fmlabel2`, `dhint`, `w1–w4`, `lk1–lk4`, `exportB`…).

## Definition of done

1. Change works locally with zero console/page errors (smoke run above).
2. zh and EN both updated; toggle verified.
3. Desktop 1440px and ≤960px single-column both render sane.
4. File-integrity asserts pass (single body, no duplicated sections).
5. `git commit` with a descriptive message, then `npx vercel deploy --prod --yes`, then `curl -s -o /dev/null -w "%{http_code}" https://akw0od-folio.vercel.app` → 200.
