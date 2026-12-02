# Born in Lore toolkit

Practical Remotion pipeline for flat-puppet “born as” films.

Full agent checklist: [`.cursor/skills/born-in-lore-remake/SKILL.md`](../.cursor/skills/born-in-lore-remake/SKILL.md)

## Quick start (John 15s)

```bash
npm install
npm run remotion                 # composition: BornAsJohn15
npm run remotion:render:john15
```

Output: `public/outputs/videos/born-as-john-15s.mp4` (450 frames @ 30fps, 1920×1080)

## Layout

| Path | Role |
| --- | --- |
| `public/characters/bil/` | flat vector cutouts (transparent PNG) |
| `public/backgrounds/bil/` | illustrated western plates |
| `public/audio/western-bed-30s.mp3` | ambient bed (no VO) |
| `src/remotion/scripts/john-15s-newsreel-source.ts` | timed beats + Vietnamese lines |
| `src/remotion/BornAsJohn15.tsx` | composition |
| `src/remotion/components/bil/BilStage.tsx` | BIL stage / cast / camera |
| `src/remotion/components/bil/BilActor.tsx` | pose-sheet actor |
| `src/remotion/components/bil/StageEffects.tsx` | dust, lantern, campfire, wind |

## What is NOT in this toolkit

Film “Newsreel” overlays are intentionally excluded:

- no grain / scratches
- no sepia multiply wash
- no letterbox / film gate
- no whip-wipe transitions
- no `NewsreelOverlays` module

## Style rules (short)

- Thick black outlines, flat cel colors, hard shadows
- Intact full-body sprites + bob/sway (no severed-limb T-pose)
- Second-person “you”, cold-open spoil → origin → life beat → CTA
- Remember-callbacks + chapter stamps

## Fidelity gaps vs original Born in Lore

- No original channel VO / licensed music (ambient bed only)
- AI-redrawn plates approximate style; not pixel-identical to channel art
- 15s compression vs multi-minute chapter structure
