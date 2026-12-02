# Dùng toolkit này với Google Antigravity

Hướng dẫn mở project, gắn skill, prompt agent làm video “born as” 15s, preview/render Remotion.

**Đường dẫn toolkit:** `E:\born-in-lore-remotion-toolkit`

> **Không dùng Newsreel overlays** — toolkit này **không** có (và **không** được thêm) grain, sepia, letterbox/film gate, whip-wipe. Giữ look cel phẳng + BilActor + caption.

---

## Antigravity là gì (ngắn)

Google Antigravity là IDE/agent AI. Agent đọc:

| Loại | Vai trò | Vị trí trong repo này |
| --- | --- | --- |
| **Rules** (`AGENTS.md`) | Luôn bật — ràng buộc dự án | `AGENTS.md` (root) |
| **Skills** (`SKILL.md`) | Workflow theo nhiệm vụ | `.agents/skills/born-in-lore-remake/` |
| **Prompt turn** | Việc cụ thể bạn gõ mỗi lần | Chat agent |

Docs: [Getting started](https://antigravity.google/docs/getting-started/) · [Skills](https://antigravity.google/docs/skills/) · [Rules](https://antigravity.google/docs/rules/)

---

## 1. Mở toolkit trong Antigravity

### App Antigravity (standalone)

1. Mở **Google Antigravity**.
2. **New Project** → **Add Folder** → chọn `E:\born-in-lore-remotion-toolkit`.
3. **Create**.
4. Chọn **Local mode** (làm trực tiếp trên folder) nếu được hỏi.
5. Gõ prompt vào ô agent (ví dụ mẫu ở mục 5).

### Extension trong VS Code / IDE khác

1. Mở folder `E:\born-in-lore-remotion-toolkit` trong editor.
2. Mở panel **Google Antigravity** (Activity Bar / Toggle Agent).
3. Chat trong panel — cùng context rules/skills của project.

### CLI (`agy`)

```powershell
cd E:\born-in-lore-remotion-toolkit
agy
```

Hoặc một shot: `agy -i "Đọc AGENTS.md và skill born-in-lore-remake, tóm tắt pipeline"`

---

## 2. Cài dependency & preview Remotion

Trong terminal Antigravity (hoặc PowerShell ngoài):

```powershell
cd E:\born-in-lore-remotion-toolkit
npm install
npm run remotion
```

- Studio mở → chọn composition **`BornAsJohn15`**.
- Lần render đầu có thể tải browser binaries của `@remotion/cli`.

| Script | Việc |
| --- | --- |
| `npm run remotion` | Remotion Studio (preview) |
| `npm run remotion:render:john15` | Xuất MP4 15s |
| `npm run typecheck` | Kiểm tra TypeScript |

Render tay tương đương:

```powershell
npx remotion render src/remotion/index.ts BornAsJohn15 public/outputs/videos/born-as-john-15s.mp4
```

Output: `public/outputs/videos/born-as-john-15s.mp4` (450 frames @ 30fps, 1920×1080).

---

## 3. Trỏ agent Antigravity vào skills

Repo **đã sẵn** cấu hình Antigravity:

```
AGENTS.md                                          ← rules luôn bật
.agents/skills/born-in-lore-remake/SKILL.md        ← skill Antigravity (chuẩn)
.cursor/skills/born-in-lore-remake/SKILL.md        ← bản mirror Cursor
```

### Agent tự nhận skill

Antigravity quét `.agents/skills/*/SKILL.md`. Khi prompt nói “born as”, Remotion, BilActor… agent nên đọc `born-in-lore-remake`.

Ép dùng skill (nếu hỗ trợ slash):

```text
/born-in-lore-remake
```

Hoặc nhắc rõ trong prompt:

```text
Đọc và làm theo skill born-in-lore-remake (.agents/skills/born-in-lore-remake/SKILL.md).
```

### Kiểm tra skills đang active

Trong agent panel: **⋯ → Customizations → Skills**. Phải thấy `born-in-lore-remake`.

### Nếu mở bản copy khác / máy khác

Copy cả folder skill:

```powershell
# từ toolkit gốc
Copy-Item -Recurse `
  "E:\born-in-lore-remotion-toolkit\.agents\skills\born-in-lore-remake" `
  "<path-project-moi>\.agents\skills\born-in-lore-remake"
```

Hoặc skill global (mọi workspace):

```
%USERPROFILE%\.gemini\config\skills\born-in-lore-remake\SKILL.md
```

Giữ `AGENTS.md` ở root project mới.

### Remotion skills bổ sung (tùy chọn)

Toolkit tối giản chỉ ship `born-in-lore-remake`. Nếu cần skill Remotion chi tiết hơn (markup, render, captions), copy từ project nguồn:

`E:\MY PROJECT\test_render_vide\.cursor\skills\remotion-*`

sang `.agents/skills/<tên>/` (mỗi skill một folder + `SKILL.md`).

---

## 4. Cấu trúc cần biết khi prompt

| Path | Vai trò |
| --- | --- |
| `src/remotion/BornAsJohn15.tsx` | Composition chính 15s |
| `src/remotion/Root.tsx` | Đăng ký composition |
| `src/remotion/scripts/john-15s-newsreel-source.ts` | Beat timed + dòng caption VI (tên file lịch sử — **không** có overlay Newsreel) |
| `src/remotion/components/bil/` | BilStage, BilActor, StageEffects |
| `src/remotion/components/Captions.tsx` | Chapter + dòng chữ |
| `public/characters/bil/` | Cutout PNG |
| `public/backgrounds/bil/` | BG western |
| `public/audio/western-bed-30s.mp3` | Bed ambient |

Pipeline style: cold-open spoil → origin → life beat → CTA; “Remember …”; pose `idle` / `walk` / `talk` / `draw` / `sad`…

---

## 5. Prompt mẫu (copy-paste)

### Prompt A — remake nhân vật mới 15s

```text
Đọc AGENTS.md và skill born-in-lore-remake.

Tạo video Remotion 15 giây (450 frames @ 30fps, 1920×1080) kiểu “Nếu bạn sinh ra là [TÊN NHÂN VẬT]”:
- Style: flat vector puppet, thick black outlines, cel shading; BilStage + BilActor + Captions
- Beat sheet tiếng Việt, ngôi “bạn”, 4 beat: Hook → Sinh ra → Đời sống → CTA/Remember
- File script mới trong src/remotion/scripts/, composition mới, đăng ký Root.tsx
- Tái dùng public/characters/bil và backgrounds/bil nếu hợp; nếu thiếu asset thì liệt kê PNG cần thêm (không bịa path)
- Motion chỉ dùng useCurrentFrame / interpolate / spring
- KHÔNG thêm Newsreel overlays (grain, sepia, letterbox, whip-wipe)
- Thêm script npm render tương ứng
Sau đó chạy typecheck và hướng dẫn preview bằng npm run remotion.
```

### Prompt B — chỉnh beat / caption của John 15s

```text
Làm theo skill born-in-lore-remake.
Sửa src/remotion/scripts/john-15s-newsreel-source.ts:
- Giữ đúng 15.0s @ 30fps (tổng 450 frames)
- Viết lại lines tiếng Việt sắc hơn, giữ ngôi “bạn”
- Stamp/Remember ngắn, đậm
Không đụng overlay film; không đổi duration trừ khi tôi yêu cầu.
Preview composition BornAsJohn15.
```

### Prompt C — render MP4

```text
Render composition BornAsJohn15 ra MP4 bằng npm run remotion:render:john15.
Báo đường dẫn file output và xác nhận không có grain/sepia/letterbox trong composition.
```

---

## 6. Lệnh render (nhanh)

```powershell
cd E:\born-in-lore-remotion-toolkit
npm run remotion:render:john15
```

Hoặc:

```powershell
npx remotion render src/remotion/index.ts BornAsJohn15 public/outputs/videos/born-as-john-15s.mp4
```

Composition mới (sau khi agent tạo), ví dụ:

```powershell
npx remotion render src/remotion/index.ts BornAsArthur15 public/outputs/videos/born-as-arthur-15s.mp4
```

---

## 7. Việc KHÔNG làm

- ❌ Grain / film noise  
- ❌ Sepia / wash “newsreel”  
- ❌ Letterbox / film gate  
- ❌ Whip-wipe chuyển cảnh kiểu archival  
- ❌ Photoreal / 3D / limb đứt T-pose  
- ❌ VO/nhạc bản quyền kênh gốc (dùng bed có sẵn hoặc captions-only)

---

## 8. Checklist nhanh

1. Mở `E:\born-in-lore-remotion-toolkit` trong Antigravity  
2. `npm install` → `npm run remotion` → `BornAsJohn15`  
3. Xác nhận skill `born-in-lore-remake` trong Customizations  
4. Paste Prompt A/B/C  
5. `npm run remotion:render:john15` → lấy MP4  

Chi tiết pipeline: `docs/born-in-lore-toolkit.md` · Quick start: `README.md`
