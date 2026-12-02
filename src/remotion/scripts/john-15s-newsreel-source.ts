/**
 * 15s Vietnamese "born as John Marston" beat sheet.
 * Exactly 15.0s @ 30fps (450 frames).
 *
 * Filename kept for continuity with the upstream project; this toolkit
 * does NOT apply Newsreel film overlays (grain / sepia / letterbox / whip-wipe).
 */

export type John15Beat = {
  id: string;
  chapter: string;
  fromSec: number;
  toSec: number;
  mood: "hook" | "cradle" | "camp" | "cta";
  cast: Array<"johnAdult" | "johnBaby" | "dutch" | "abigail">;
  johnPose:
    | "idle"
    | "handsHips"
    | "walk"
    | "kneel"
    | "sad"
    | "child"
    | "draw"
    | "talk";
  bg: string;
  stamp?: string;
  /** Optional editorial headline (available for captions / stamps; not a film overlay). */
  headline: string;
  lines: string[];
};

export const JOHN15_VIDEO_META = {
  title: "Nếu bạn sinh ra là John Marston",
  durationSec: 15,
  fps: 30,
  width: 1920,
  height: 1080,
  compositionId: "BornAsJohn15",
  chapters: [
    { title: "Hook", start: 0 },
    { title: "Sinh ra", start: 3.5 },
    { title: "Băng đảng", start: 7 },
    { title: "Kết", start: 11.2 },
  ],
} as const;

export const JOHN15_BEATS: John15Beat[] = [
  {
    id: "hook",
    chapter: "Prologue",
    fromSec: 0,
    toSec: 3.5,
    mood: "hook",
    cast: ["johnAdult"],
    johnPose: "talk",
    bg: "backgrounds/bil/desert-fort.jpg",
    stamp: "BẠN SẼ CHẾT",
    headline: "BẠN SẼ CHẾT",
    lines: [
      "Nếu bạn sinh ra là John Marston,",
      "bạn săn lại băng đảng cũ — rồi chết trên bậc thềm nhà.",
    ],
  },
  {
    id: "cradle",
    chapter: "Sinh ra",
    fromSec: 3.5,
    toSec: 7,
    mood: "cradle",
    cast: ["johnBaby"],
    johnPose: "child",
    bg: "backgrounds/bil/cradle-room.jpg",
    headline: "SINH RA TRÊN SA MẠC",
    lines: [
      "Bạn chào đời giữa súng và cát.",
      "Hãy nhớ cái nôi trống đó.",
    ],
  },
  {
    id: "camp",
    chapter: "Băng đảng",
    fromSec: 7,
    toSec: 11.2,
    mood: "camp",
    cast: ["johnAdult", "dutch"],
    johnPose: "walk",
    bg: "backgrounds/bil/gang-camp.jpg",
    headline: "DUTCH NHẶT BẠN",
    lines: [
      "Dutch nhặt bạn lên. Bạn yêu Abigail, có một đứa con.",
      "Hãy nhớ lời hứa về trang trại.",
    ],
  },
  {
    id: "cta",
    chapter: "Kết",
    fromSec: 11.2,
    toSec: 15,
    mood: "cta",
    cast: ["johnAdult", "abigail"],
    johnPose: "sad",
    bg: "backgrounds/bil/desert-fort.jpg",
    stamp: "REMEMBER",
    headline: "BẠN CÒN THEO DUTCH?",
    lines: [
      "Bạn đổi mạng mình để gia đình sống.",
      "Vậy… bạn còn theo Dutch không?",
    ],
  },
];
