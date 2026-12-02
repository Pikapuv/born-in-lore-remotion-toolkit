# Born in Lore · Remotion Toolkit

**EN** — Minimal Remotion project to recreate a 15s “born as John Marston” flat-puppet video (BilStage + BilActor + captions).  
**VI** — Toolkit Remotion tối giản để dựng video 15 giây “sinh ra là John Marston” (puppet phẳng + caption).

> **Note:** This toolkit does **not** include style-71 Newsreel film overlays (no grain, sepia wash, letterbox/film gate, or whip-wipe). Timing and BIL puppet staging are kept; the look is clean illustrated cel, not archival newsreel.

---

## Quick start / Cài đặt nhanh

```bash
cd E:\born-in-lore-remotion-toolkit   # or your clone path
npm install
npm run remotion                      # Studio preview → composition BornAsJohn15
npm run remotion:render:john15        # → public/outputs/videos/born-as-john-15s.mp4
```

| Script | What it does |
| --- | --- |
| `npm run remotion` | Open Remotion Studio |
| `npm run remotion:render:john15` | Render 15s @ 30fps, 1920×1080 |
| `npm run typecheck` | TypeScript check |

---

## What you get / Nội dung

| Path | Role |
| --- | --- |
| `src/remotion/BornAsJohn15.tsx` | Main composition (450 frames) |
| `src/remotion/Root.tsx` | Registers `BornAsJohn15` only |
| `src/remotion/scripts/john-15s-newsreel-source.ts` | Timed beats + Vietnamese lines |
| `src/remotion/components/bil/` | `BilStage`, `BilActor`, `StageEffects` |
| `src/remotion/components/Captions.tsx` | Chapter + caption lines |
| `public/characters/bil/*.png` | Flat vector cutouts |
| `public/backgrounds/bil/*` | Western BG plates |
| `public/audio/western-bed-30s.mp3` | Ambient bed |
| `.cursor/skills/born-in-lore-remake/` | Style bible / pipeline skill |
| `docs/born-in-lore-toolkit.md` | Pipeline notes |

**Not included:** Next.js studio app, provider APIs, Arthur-only comps, `NewsreelOverlays`, grain/sepia/letterbox/whip-wipe.

---

## Style (what this is)

Born in Lore visual language:

- Flat cel colors, **thick black outlines**, intact full-body puppets
- Illustrated western plates + bob/sway / walk-cycle pose sheets
- Second-person “you” narration in captions (Vietnamese)
- Chapter stamps + Remember-style callbacks

Motion is frame-driven (`useCurrentFrame` / `interpolate` / `spring`) — Remotion-safe.

---

## Folder structure

```
born-in-lore-remotion-toolkit/
├── package.json
├── remotion.config.ts
├── tsconfig.json
├── README.md
├── docs/born-in-lore-toolkit.md
├── .cursor/skills/born-in-lore-remake/SKILL.md
├── public/
│   ├── audio/western-bed-30s.mp3
│   ├── backgrounds/bil/
│   ├── characters/bil/
│   └── outputs/videos/          # render target (gitignored)
└── src/remotion/
    ├── index.ts
    ├── Root.tsx
    ├── BornAsJohn15.tsx
    ├── scripts/john-15s-newsreel-source.ts
    └── components/
        ├── Captions.tsx
        └── bil/
            ├── BilActor.tsx
            ├── BilStage.tsx
            └── StageEffects.tsx
```

---

## Antigravity (Google AI IDE)

Dùng toolkit với **Google Antigravity**: mở folder này → agent đọc `AGENTS.md` + skill `.agents/skills/born-in-lore-remake/` → prompt remake 15s → render MP4.

**Hướng dẫn đầy đủ (tiếng Việt):** [`ANTIGRAVITY.md`](./ANTIGRAVITY.md)

Tóm tắt:

```powershell
cd E:\born-in-lore-remotion-toolkit
npm install
npm run remotion
# Trong Antigravity: nhắc skill born-in-lore-remake; không thêm Newsreel overlays
npm run remotion:render:john15
```

---

## Requirements

- Node.js 18+
- npm

First render may download Remotion browser binaries via `@remotion/cli`.

---

## License / assets note

Character and background art are project assets for this remake toolkit. Music bed is a short ambient loop — replace with your own licensed audio for commercial use. Not affiliated with Rockstar Games or the original Born in Lore channel.
