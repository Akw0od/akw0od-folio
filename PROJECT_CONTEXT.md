# PROJECT_CONTEXT

## Purpose & audience

Personal portfolio for **Akw0od** (gaoao2300@gmail.com, github.com/Akw0od). Goals, in order:
1. Land a full-time product/design-engineer role and attract collaborations (explicit "Looking For" CTA).
2. Demonstrate craft through interactive design (the site itself is the proof of skill).
3. Serve as a teaching artifact for an AI-interaction-design course the owner is building.

Audience: recruiters/hiring managers, potential collaborators, course students. Bilingual **zh-CN (default) / EN** via runtime dictionary toggle.

Design lineage: interaction style studied from kashyaprayas.com (bento grid, faux-UI easter eggs, self-aware copy), rebuilt with an original visual system (bone/ink/International-Klein-Blue) and an original narrative.

## Narrative spine — five acts (IMPLEMENTED)

Blue full-width bands divide the page: `< HELLO />` → `< WORKS />` → `< HOW I SHIP />` → `< OFF DUTY />` → `< CONTACT />`. Core positioning line: "one human + an AI fleet = a full product line."

## Feature inventory

### IMPLEMENTED (verified in code, commit `3d448a3`)

**Act 1 · HELLO**
- Hero card: bilingual headline, intro with "[ context truncated ]" gag, typewriter "Narrator" line, interactive dot-field canvas (pointer ripple in IKB).
- **Gengar Squadron** shooter (canvas): mouse-steered ship, wingmen "CLAUDE CODE" & "CODEX" with lagged follow, think-level system (LV1→LV3 = denser fire), ULTRACODE laser super (charge via kills, `U` key or pulse button), **boss fight "LEGACY BUG"** (aimed + fan bullets, minion summons, HP bar) → win state. Best score in `localStorage`.
- Title card: full-bleed portrait (`assets/avatar.jpg`) with breathing scale + pointer parallax; faux-Figma font picker that live-morphs the word "Product"; Figma selection-box decoration.
- Local time (GMT+8), dwell timer, dot-matrix stat cells.

**Act 2 · WORKS**
- **CRT TV preview**: 4 channels, remote control (CH1-4 + power), channel-zap white-noise burst (canvas), green phosphor channel badge, CRT power-off line collapse, scanlines + vignette. Click screen → opens project URL; channels without a public URL show "SIGNAL LOST".
- Channels: 1 JOB MASTER (github.com/Akw0od/job-master — repo screenshot; no deployed site), 2 TMIND AI (no public URL), 3 TAOISTFATE (taoistfate.com, EN screenshot), 4 HUSKY PATHS (huskypaths.com, EN screenshot). Hovering the project list also zaps channels.

**Act 3 · HOW I SHIP**
- 4-step pipeline card (idea → pair with Claude Code → ship → next) with animated arrows.
- Shipping Log (real milestones), Now card, Stack chips, Invisible Cities quote (work philosophy).

**Act 4 · OFF DUTY**
- **Interest card deck**: 6 pixel-art cards (ski/iron/neidan/divine/web/ai), hover fans out, click 3D-flips; DIVINE card rerolls a random hexagram + omen every flip.
- **The Fifth Peak**: isometric pyramid snow mountain (SVG, generated); layers rise on scroll; skier climbs waypoints, plants the grey 5th flag (turns blue), descends with 720° backflip + snow spray. Visualizes owner's real goal list.
- **Chapel FM**: generative Mondrian stained glass (recursive split, shimmer) + Web-Audio radio with two stations — FM1 8-bit loop, FM2 "temple frequency" (synth woodblock + bell; glass warms via CSS filter).
- Likes list, 7 real 2026 goals (clickable checkboxes), poppable bubble wrap (pops reveal IKB core).

**Act 5 · CONTACT**
- "[ Restoring context ]" heading; **Looking For** card whose 3 rows open pre-drafted mailto emails (job/collab/fun; zh/en templates).
- **Session receipt `/export`**: canvas-rendered pixel receipt (dwell time, bugs fixed, boss status, bubbles popped, card flips, TV zaps, drawn hexagram) with barcode, shown in overlay, downloadable PNG. Fed by global `STATS` instrumentation.
- Mail row, footer (socials, "All Lefts Unreserved", 完了。card).

**Cross-cutting**
- zh/EN i18n dictionary (`I18N`), persisted in `localStorage('folio-lang')`.
- Loader animation; scroll-reveal for all cells; SEO meta + OG tags; compressed JPEG assets with `loading="lazy"`.

### PARTIAL
- **Mobile**: layout collapses to single column and works, but the shooter (mouse-steered) and boss dodging are effectively unplayable on touch; TV/remote stack vertically but are untested on real devices.
- **LinkedIn links**: wired, but to `linkedin.com/feed/` (owner's own feed) — needs the owner's `linkedin.com/in/<id>` profile URL.
- **OG image**: `og:image` is a relative path (`assets/avatar.jpg`); some scrapers require an absolute URL.

### PLANNED (discussed, not built)
- Beat-the-boss unlocks a 7th pixel card (collection/game cross-link).
- GitHub contribution heatmap cell.
- `prefers-reduced-motion` support.
- Replace CH1 with the deployed Job Master site once it ships (`PREV_URL[0]`, screenshot, copy).

### DEPRECATED (existed earlier in this codebase, since removed)
- Pong cell (redundant with hero game) — removed in five-act restructure.
- "Live Shot" static screenshot row — removed (TV already shows works).
- DateDrop as CH1; RizzLab mobile card; small avatar sticker badge; browser-frame works preview (pre-TV); persona "林小满" branding (site now uses owner's real identity).

### UNCERTAIN
- Whether TMind has a public marketing URL to link (CH2 currently `null` → SIGNAL LOST is intentional).
- Job Master product status (repo is an Agent Skill workspace, updated 2026-07-13; a separate auth/payments design discussion exists — none of it is in this repo).

## Related but separate projects (NOT in this repo)
- `dev/mynd-ai` — Oobe-XR replica study (Three.js) — course material.
- `dev/akw0od-session` — "SESSION LOG" greenbar-paper concept portfolio — course material.
- Job Master (github.com/Akw0od/job-master) — separate product; only referenced by screenshot/link here.
