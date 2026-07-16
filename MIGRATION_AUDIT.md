# MIGRATION_AUDIT

Audit of claims vs code at commit `3d448a3` (2026-07-14). Codebase is source of truth.

## Verified feature status

| Item | Status | Evidence |
|---|---|---|
| Five-act structure, IKB act bands | IMPLEMENTED | 5 `.sechead` bands in HTML; commit `da70de6` |
| Shooter + wingmen + think levels + ULTRACODE + LEGACY BUG boss + win state | IMPLEMENTED | one IIFE, `STATS.boss` set in `winGame()` |
| CRT TV, remote, noise zap, power off, click-to-visit / SIGNAL LOST | IMPLEMENTED | `switchChannel/noiseBurst/tvPwr` |
| TV channels: TMind(Vercel)/TaoistFate(EN)/HuskyPaths(EN)/JobMaster(GitHub) | IMPLEMENTED | `PREV_URL=[tmind-web, taoistfate, huskypaths, repo]`; Job Master uses a product dashboard screenshot |
| Pipeline card, Shipping Log, Now, Stack, quote | IMPLEMENTED | `.pipe` CSS/HTML present |
| 6-card interest deck with flip + hexagram reroll | IMPLEMENTED | `CARDS` len 6, `HEXAGRAMS/OMENS` |
| Fifth Peak mountain (climb/flag/backflip/spray) | IMPLEMENTED | `buildPeak()` |
| Chapel FM two stations (8-bit / temple woodblock+bell) | IMPLEMENTED | `startSeq()` station branch, `fmSwitch` |
| Mailto drafts (3 templates × zh/en) | IMPLEMENTED | `DRAFTS`, `#lookList` |
| Session receipt export w/ STATS instrumentation | IMPLEMENTED | `drawReceipt()`, `STATS` writes in 6 modules |
| zh/EN i18n toggle persisted | IMPLEMENTED | `I18N`, `localStorage('folio-lang')` |
| SEO/OG meta, lazy images, compressed JPEGs | IMPLEMENTED | head block; assets 87–385KB |
| Real 2026 goals list (7 items) | IMPLEMENTED | `t1–t7` |
| Pong, Live-Shot row, DateDrop CH1, RizzLab card, sticker badge | DEPRECATED (removed) | grep `pongCv` = 0; assets deleted |
| Boss→7th card unlock, GitHub heatmap, reduced-motion | PLANNED only | discussed in session; zero code |
| Mobile playability of game | PARTIAL | pointer-only steering; no touch design |
| LinkedIn profile link | PARTIAL | points at `/feed/`, needs `/in/<id>` |

## Conflicts & corrections (conversation vs code)

1. **Persona drift**: early session built the site as fictional persona "林小满/Xiaoman Lin"; repo directory is still named `xiaoman-folio`, but all content/identity is now the real owner (Akw0od). Directory name is cosmetic-only; Vercel project name is `akw0od-folio`. → Optional rename on GitHub migration.
2. **Conversation mentions Three.js/WebGL heroes** — those belong to sibling project `dev/mynd-ai`, NOT this repo. This site has no WebGL (2D canvas + SVG only).
3. **An auth/payments plan (Better Auth + Postgres, WeChat/Google login)** was discussed in-session — it concerns **Job Master**, not this portfolio. No auth code exists or belongs here.
4. **`og:image` relative path** — corrected to the absolute production URL; canonical, OG URL, and Twitter image metadata now match production.
5. **Orphan key**: JS still reads legacy `localStorage('runner-best')` name? — No: verified only `squad-best` is used; `runner-best` may linger in visitors' storage from earlier deploys (harmless). UNCERTAIN whether any deployed visitors carry it; no action needed.

## Migration risks

- **Single-file editing hazard**: string-replacement edits with non-unique anchors have previously duplicated the file (documented in DECISIONS #12, AGENTS.md). Highest practical risk for future agents.
- **CDN pinning**: site breaks offline / if jsdelivr is blocked (e.g., some CN networks); Google Fonts also CN-unreliable. Consider vendoring if CN audience matters.
- **Vercel link**: `.vercel/project.json` ties deploys to team `akw0ods-projects`. New machines need `npx vercel login` (+ `vercel link` if the folder is re-cloned without `.vercel/`).
- **No CI**: deploys are manual CLI; GitHub migration could add a Vercel Git integration — note owner had a broken Vercel git integration on another project (DateDrop) and deploys manually there; decide integration per-repo.
- **Assets are screenshots of live third-party-styled sites** — refresh cadence is manual (re-screenshot when products change).

## UNCERTAIN / requires owner confirmation

- LinkedIn profile URL; Job Master deployment timeline.
- Whether to rename repo dir `xiaoman-folio` → `akw0od-folio` when pushing to GitHub.
- Whether CN-network font/CDN fallback matters for the target audience.
