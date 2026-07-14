# ARCHITECTURE

## One file, three zones

`index.html` is the entire application (~2,200 lines):

```
<head>
  meta/SEO/OG · favicon (inline SVG data URI) · Google Fonts <link>
  <style>            ~600 lines, section-commented
<body>
  loader → .wrap (12-col bento grid, 5 acts) → receipt overlay
  <script gsap> <script ScrollTrigger> <script lenis>   (CDN, classic)
  <script>           ~1,100 lines, IIFE modules, section-commented
```

No build, no bundler, no package.json. Deployed as-is to Vercel static hosting.

## CSS system

- Custom properties in `:root`: `--bg #edeae1` (bone), `--card`, `--tint`, `--line`, `--accent #1f3fd8` (IKB), `--accent-deep`, `--ink #17160f`, `--dark`, plus font stacks (`--font-d/serif/m/dot`).
- Layout: `.wrap` = `grid-template-columns:repeat(12,1fr)`; span helpers `.s2….s12`; cells auto-stretch per row (equal heights). Mobile ≤960px: every span → 12.
- `.cell` variants: `--tint`, `--flush`, `--dark`; `.dm` adds IKB diamond lattice markers; `.sechead` = solid IKB act band.
- Section-commented blocks: LOADER / BENTO SHELL / NAV / HERO(+game) / TITLE CARD / PIPELINE / TV / DECK / PEAK / CHAPEL / QUOTE+LISTS / CONTACT+RECEIPT / FOOTER.

## JS modules (top → bottom, all in one `<script>`)

| Module | Key symbols | Notes |
|---|---|---|
| Session stats | `STATS{t0,bugs,boss,pops,hex,zaps,flips}` | global; fuels receipt |
| i18n | `I18N{zh,en}`, `LANG`, `applyLang()` | `data-i` attributes; `localStorage('folio-lang')` |
| Lenis + reveals | `lenis`, `revealAll()` | `.rv` cells fade-up via ScrollTrigger |
| Loader | timeline → removes `#loader` | body scroll locked until done |
| Typewriter, clock | `typeLoop()`, `tickClock()` | lang-aware lines; GMT+8 |
| Font picker | `FONTS[]`, morphs `#morphWord` | faux-Figma panel |
| Hero dot field | `#heroFx` canvas loop | pointer ripple |
| Title portrait | `#tcArt/#tcImg` | breathing scale + parallax |
| **Shooter** | one IIFE: `GENGAR→SHIP` sprite grid strings, `wings[]`, `lv`, `ultra`, `boss`, `ebullets` | pixel sprites = char-matrix → canvas `fillRect`; `PX` palette is shared and mutated (`PX.P`, `PX.R`) |
| Card deck | `SPRITES`, `CARDS`, flip via GSAP `rotationY` | DIVINE rerolls `HEXAGRAMS/OMENS` |
| **Fifth Peak** | `buildPeak()` IIFE | isometric pyramid SVG string-built; GSAP timeline climb/flag/descent |
| **Chapel FM** | `buildChapel()` IIFE: recursive pane split, `note()`, `startSeq()`, `station 1/2` | Web Audio only; FM2 = woodblock+bell; glass warmed by CSS filter |
| **TV** | `switchChannel()`, `noiseBurst()`, power, `PREV_BG/URL/NAME` arrays | channel index == worklist row index |
| Mail drafts | `DRAFTS{zh,en}` → `mailto:` | Looking-For rows |
| **Receipt** | `drawReceipt()` → canvas → dataURL | overlay `#receipt`, download `<a download>` |
| Todos toggle | checkbox list | not persisted |

Interaction contract: worklist hover / remote buttons / TV all mutate the same channel index; game and toys write into `STATS`; receipt reads it.

## Data & state

- **No backend, no database, no auth, no cookies.** All state is in-page.
- `localStorage` keys: `folio-lang` (zh/en), `squad-best` (shooter best), `runner-best` (legacy from removed runner; harmless orphan).
- External requests at runtime: jsdelivr CDN (gsap, ScrollTrigger, lenis), Google Fonts, nothing else. `mailto:` and outbound project links are plain anchors/`window.open`.

## External services

| Service | Role | Config |
|---|---|---|
| Vercel | static hosting, project `akw0od-folio`, team `akw0ods-projects` | `.vercel/project.json` (checked in), deploy via CLI |
| jsdelivr / Google Fonts | runtime CDN | none |
| GitHub | `Akw0od/job-master` is only a link target | none |

Site must be online-capable at first paint (CDN deps). PLANNED alternative (not done): vendor the three JS libs locally for offline demos.
