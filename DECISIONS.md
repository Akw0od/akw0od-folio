# DECISIONS

Key choices and why. All IMPLEMENTED unless noted.

1. **Single-file, zero-build.** Portfolio doubles as course material; "view-source is the docs". No framework/bundler so any static server runs it. Trade-off accepted: a 2,200-line file needs disciplined section comments (see AGENTS.md editing rules).
2. **Runtime CDN deps (GSAP/ScrollTrigger/Lenis/Google Fonts).** Keeps repo tiny. Trade-off: no offline; pinned versions in URLs (`gsap@3.12.5`, `lenis@1.1.18`).
3. **Five-act narrative** (HELLO/WORKS/HOW I SHIP/OFF DUTY/CONTACT) with solid IKB bands. Chosen after diagnosing "toys > message". Every toy is assigned to an act; redundant toys (Pong, Live-Shot row) were deleted rather than kept.
4. **Palette: bone `#edeae1` / ink `#17160f` / International Klein Blue `#1f3fd8`**, single accent system. Purple exists only inside game sprites. Avoids dark-mode-neon AI-slop look on purpose.
5. **Pixel art as code.** All sprites (ship, wingmen, bugs, boss, 6 interest cards) are char-matrix strings rendered via canvas `fillRect`; iso mountain and stained glass are generated geometry. Zero image assets for art; JPEG assets are only real product screenshots + portrait.
6. **i18n via in-page dictionary** (`data-i` + `I18N`), not routes/SSR. Every user-facing string must exist in both `zh` and `en`.
7. **Images: JPEG via `sips`, not WebP** — local ffmpeg lacks webp encoder, macOS `sips` was the available tool. 8.4MB PNG → 1.3MB JPG. PLANNED: WebP/AVIF if a proper encoder enters the toolchain.
8. **TV channels with no public URL use `PREV_URL=null` → "SIGNAL LOST"** rather than fake links. CH1 Job Master intentionally points at its GitHub repo (product not deployed); CH2 TMind points at its Vercel marketing site.
9. **Contact = drafted mailto + printable session receipt**, no forms/backend. Email address is deliberately public. Receipt reads a global `STATS` object instrumented across toys — the "[ context truncated ]" opening pays off as "context saved" at exit.
10. **Deploy = Vercel CLI from local**, git is history-only (no CI, no git-push integration). Commit before deploy is the convention; a mid-session rollback (`git checkout HEAD -- index.html`) already saved the project once.
11. **LinkedIn links point at `/feed/`** — TEMPORARY (owner to supply `linkedin.com/in/<id>`).
12. **Editing convention learned the hard way**: bulk edits to `index.html` via string replacement must anchor on unique strings and search *forward* from a start index — a section-comment name collision (CSS vs JS both titled "ISO MAZE") once duplicated half the file. Sanity checks (`<body> count == 1`) are now part of the workflow (see AGENTS.md).
