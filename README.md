# akw0od-folio

Personal portfolio of **Akw0od** (design engineer & AI builder). A single-file, zero-build interactive site: bento grid, playable mini-game with boss fight, CRT-TV work previews, synth radio, and a printable "session receipt".

- **Production**: https://akw0od-folio.vercel.app
- **Repo shape**: one `index.html` (~2,200 lines) + `assets/*.jpg`. No framework, no build step, no backend.

## Quick start

```bash
# serve locally (any static server works)
python3 -m http.server 4174
# open http://localhost:4174
```

## Deploy

```bash
npx vercel deploy --prod --yes   # project: akw0od-folio (team akw0ods-projects)
```

## Verify

```bash
node tests/portfolio-contract.mjs
```

The contract checks cover current project links, sharing metadata, semantic controls, and bilingual dynamic card copy. Run the local browser smoke pass described in `AGENTS.md` before deploying.

## Stack

| Layer | Choice |
|---|---|
| Markup/styles/logic | Hand-written HTML/CSS/JS in `index.html` |
| Animation | GSAP 3.12 + ScrollTrigger (CDN) |
| Smooth scroll | Lenis 1.1 (CDN) |
| Fonts | Google Fonts (Hanken Grotesk, Lora, Space Mono, DotGothic16, Noto Sans/Serif SC + 5 picker-demo fonts) |
| Audio | Web Audio API (synthesized in-page; no audio files) |
| Hosting | Vercel static |

## Structure

```
index.html        everything: CSS → HTML (5 narrative acts) → JS modules
assets/
  avatar.jpg            hero portrait illustration
  work-tmind.jpg        TV channel 1
  work-taoistfate.jpg   TV channel 2 (EN version)
  work-huskypaths.jpg   TV channel 3 (EN version)
  work-jobmaster.jpg    TV channel 4 (product dashboard screenshot)
.vercel/          Vercel project link (do not edit)
```

Full docs: `PROJECT_CONTEXT.md` (features & status), `ARCHITECTURE.md` (code map), `DECISIONS.md`, `TODO.md`, `AGENTS.md` (for coding agents), `MIGRATION_AUDIT.md`.
