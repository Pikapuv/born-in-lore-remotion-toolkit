# AGENTS.md — Born in Lore Remotion toolkit

Always-on rules for Antigravity (and compatible agents) working in this repo.

## Project

- Minimal Remotion project for flat 2D “born as …” shorts (BilStage / BilActor / captions).
- Reference composition: `BornAsJohn15` (450 frames @ 30fps, 1920×1080).
- Preview: `npm run remotion` · Render: `npm run remotion:render:john15`

## Must follow

1. Read skill `born-in-lore-remake` before creating or extending a “born as” video.
2. Drive motion with `useCurrentFrame` / `interpolate` / `spring` only — no `Date.now`, no CSS transitions for timeline motion.
3. Keep thick black outlines, flat cel colors, intact full-body puppets (no severed limbs / T-pose gaps).
4. Captions: second-person “you”, Vietnamese preferred; chapter stamp + Remember-style callbacks.
5. Register new compositions in `src/remotion/Root.tsx`.

## Do NOT

- Do **not** add Newsreel / film overlays: grain, sepia wash, letterbox / film gate, whip-wipe, archival “newsreel” look.
- Do **not** ship photoreal or 3D character art.
- Do **not** invent licensed VO or channel music; use `public/audio/` ambient bed or captions-only.

## Skills

- Workspace skill (Antigravity): `.agents/skills/born-in-lore-remake/SKILL.md`
- Cursor mirror: `.cursor/skills/born-in-lore-remake/SKILL.md`
- Usage guide: `ANTIGRAVITY.md`
