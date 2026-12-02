---
name: born-in-lore-remake
description: Style bible + pipeline for Remotion remakes of Born in Lore “born as” videos (flat vector puppets, chapter beats, Remember-callbacks).
---

# Born in Lore remake toolkit

Use this skill when building or extending flat 2D “born as [character]” Remotion films that should match **Born in Lore** visual language (not photoreal / not 3D / not severed-limb T-poses).

## Style bible (must match)

| Layer | Rule |
| --- | --- |
| Characters | Flat cel colors, **thick black outlines**, simple scars/stubble as hard shapes, cutout-puppet ready silhouette |
| Shading | Hard-edged cel shadows only — no soft airbrush, no photoreal skin |
| Backgrounds | Illustrated western plates (desert fort, camp, interiors) — flat sky gradients, stylized cacti, adobe geometry |
| Camera | Slow pan/zoom on a plate; character bob/sway; optional limb swing on walk |
| Narration | Second-person **“you”**; cold-open spoil → origin → life beats → punchline/CTA |
| Text | Bold chapter stamp + large caption lines; “Remember …” callbacks |
| Brand feel | Warm desert palette (sand, olive, dusty red bandana, pale sky); avoid purple glow / neon |

**Anti-patterns (do not ship):** semi-real PNG mess, 3D renders, broken skeleton / floating severed limbs, T-pose with visible joint gaps, Newsreel film overlays (grain, sepia, letterbox, whip-wipe).

## Asset layout

```
public/characters/bil/     # BIL-style cutouts (transparent PNG)
public/backgrounds/bil/    # illustrated plates (JPG/PNG 16:9)
public/audio/              # optional western bed / VO
src/remotion/scripts/      # timed beat sources
```

### Required character plates (John 15s)

- `john-adult.png` — full-body adult, hat + red bandana + bandolier
- `john-baby.png` / `john-baby-awake.png` — cradle cutouts
- Walk / draw / sad pose sheets: `john-walk-*.png`, `john-draw.png`, `john-sad.png`
- Support: `dutch.png`, `dutch-point.png`, `abigail.png`, `abigail-reach.png`

### Required BG plates

- `desert-fort.jpg` — adobe fort / desert (hook & CTA)
- `gang-camp.jpg` — outlaw camp dusk
- `cradle-room.jpg` — sparse western interior / cradle tableau

## Pipeline checklist

1. **Script** — timed beats in `src/remotion/scripts/*-source.ts` (duration, fps, lines, mood, cast, pose).
2. **Art** — flat 2D vector puppet, thick black outlines, cel shading, transparent background.
3. **Composition** — register in `Root.tsx`; Sequence per beat; `useCurrentFrame` + `interpolate` only.
4. **Motion** — intact full-body `BilActor` pose swaps + bob/sway. Never show severed sockets.
5. **Captions** — chapter stamp + second-person lines; Vietnamese preferred.
6. **Audio** — royalty-free bed under `public/audio/` if available.
7. **Render** — `npm run remotion:render:john15` → `public/outputs/videos/*.mp4`.

## Remotion rules

- Drive all animation from `useCurrentFrame()` / local Sequence frame.
- Prefer `interpolate` with clamp; avoid `Date.now` / CSS transitions.
- Do **not** add Newsreel overlays (grain, sepia, letterbox, whip-wipe).

## John 15s package (this toolkit)

- Composition id: `BornAsJohn15`
- Source: `src/remotion/scripts/john-15s-newsreel-source.ts`
- Component: `src/remotion/BornAsJohn15.tsx`
- Render: `npm run remotion:render:john15`
- Output: `public/outputs/videos/born-as-john-15s.mp4` (450 frames @ 30fps)
