import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Captions } from "./components/Captions";
import { BilStage } from "./components/bil/BilStage";
import {
  JOHN15_BEATS,
  JOHN15_VIDEO_META,
} from "./scripts/john-15s-newsreel-source";

const FPS = JOHN15_VIDEO_META.fps;

const BeatBlock: React.FC<{
  beat: (typeof JOHN15_BEATS)[number];
  durationInFrames: number;
}> = ({ beat, durationInFrames }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <BilStage beat={beat} frame={frame} durationInFrames={durationInFrames} />
      <Captions
        title={beat.chapter.toUpperCase()}
        lines={beat.lines}
        localFrame={frame}
        durationInFrames={durationInFrames}
        bottomPadding={100}
      />
    </AbsoluteFill>
  );
};

const BrandChrome: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = frame / Math.max(1, durationInFrames - 1);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 45 }}>
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 72,
          fontSize: 15,
          letterSpacing: "0.2em",
          color: "#2a180c",
          background: "rgba(255,248,230,0.88)",
          padding: "8px 14px",
          borderRadius: 8,
          fontFamily:
            '"Segoe UI", "Noto Sans", "Helvetica Neue", Arial, sans-serif',
          textTransform: "uppercase",
          fontWeight: 700,
          boxShadow: "0 2px 10px rgba(0,0,0,0.28)",
          border: "1px solid rgba(58,36,20,0.18)",
        }}
      >
        Born As · John Marston
      </div>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 36,
          height: 4,
          background: "rgba(255,255,255,0.22)",
          borderRadius: 99,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${p * 100}%`,
            height: "100%",
            background: "linear-gradient(90deg,#c62828,#e8c27a)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** 15s John Marston cut — BIL puppets + captions (no film-grain / sepia overlays). */
export const BornAsJohn15: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const globalFadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });
  const globalFadeOut = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0806" }}>
      <Audio src={staticFile("audio/western-bed-30s.mp3")} volume={0.5} />
      <AbsoluteFill style={{ opacity: globalFadeIn * globalFadeOut }}>
        {JOHN15_BEATS.map((beat) => {
          const from = Math.round(beat.fromSec * FPS);
          const to = Math.round(beat.toSec * FPS);
          const duration = Math.max(1, to - from);
          return (
            <Sequence key={beat.id} from={from} durationInFrames={duration}>
              <BeatBlock beat={beat} durationInFrames={duration} />
            </Sequence>
          );
        })}
        <BrandChrome />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
