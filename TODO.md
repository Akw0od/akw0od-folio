# TODO

## P0 — needs owner input
- [ ] Replace both LinkedIn links (`#navLinkedin`, `#footLinkedin`) with the personal profile URL `linkedin.com/in/<id>` (currently `/feed/`, which shows visitors their own feed).

## P1 — quality
- [ ] Mobile game degradation: touch steering offsets finger occlusion, or hide shooter ≤960px and keep dot field only. Real-device pass for TV/remote.
- [ ] `prefers-reduced-motion`: disable dot field, wanderers, pipe arrows, shimmer; keep content static.
- [ ] Remove orphan `localStorage('runner-best')` write-free read (legacy of deleted runner game).

## P2 — planned features (discussed, agreed, not built)
- [ ] Boss victory unlocks 7th pixel card (`???`) in the interest deck — cross-links game and collection.
- [ ] GitHub contribution heatmap cell (fetch `github.com/users/Akw0od/contributions` render, or static generate).
- [ ] When Job Master deploys: update `PREV_URL[3]`, `PREV_NAME[3]`, screenshot `assets/work-jobmaster.jpg`, worklist copy (zh/en), and background `PREV_BG[3]`.

## P3 — nice-to-have ideas (mentioned, no commitment)
- [ ] Vendor GSAP/ScrollTrigger/Lenis locally for offline demo mode.
- [ ] WebP/AVIF asset pipeline.
- [ ] Cross-link the two sibling course sites (mynd-ai, akw0od-session) once they deploy.
