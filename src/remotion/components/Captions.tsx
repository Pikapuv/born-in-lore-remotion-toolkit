import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/** System stack with full Vietnamese diacritic coverage (avoid Impact / Georgia for body). */
const VN_EDITORIAL_SANS =
  '"Segoe UI", "Noto Sans", "Helvetica Neue", Arial, sans-serif';

const CAPTION_SHADOW =
  "0 0 1px rgba(0,0,0,1), 0 1px 2px rgba(0,0,0,0.95), 0 3px 10px rgba(0,0,0,0.85), 0 8px 28px rgba(0,0,0,0.55)";

export const Captions: React.FC<{
  title: string;
  lines: string[];
  localFrame: number;
  durationInFrames: number;
  bottomPadding?: number;
}> = ({ title, lines, localFrame, durationInFrames, bottomPadding = 100 }) => {
  const { fps } = useVideoConfig();
  const frame = localFrame;

  const titleIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        padding: `0 100px ${bottomPadding}px`,
        opacity: fadeOut,
        fontFamily: VN_EDITORIAL_SANS,
        zIndex: 30,
      }}
    >
      {/* Soft scrim so body copy stays readable over busy western plates */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 320,
          background:
            "linear-gradient(180deg, rgba(12,8,4,0) 0%, rgba(12,8,4,0.55) 55%, rgba(12,8,4,0.72) 100%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", maxWidth: 1450 }}>
        <div
          style={{
            transform: `translateY(${(1 - titleIn) * 24}px)`,
            opacity: titleIn,
            marginBottom: 14,
            letterSpacing: "0.18em",
            fontSize: 20,
            fontWeight: 700,
            color: "#f0d48a",
            textTransform: "uppercase",
            textShadow: CAPTION_SHADOW,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {lines.map((line, i) => {
            const lineIn = spring({
              frame: frame - 6 - i * 5,
              fps,
              config: { damping: 16, stiffness: 110 },
            });
            return (
              <div
                key={`${i}-${line}`}
                style={{
                  transform: `translateY(${(1 - lineIn) * 16}px)`,
                  opacity: lineIn,
                  fontSize: 38,
                  lineHeight: 1.32,
                  color: "#fffaf0",
                  textShadow: CAPTION_SHADOW,
                  fontWeight: 600,
                  WebkitFontSmoothing: "antialiased",
                }}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = frame / Math.max(1, durationInFrames - 1);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 36,
          height: 4,
          background: "rgba(255,255,255,0.22)",
          borderRadius: 99,
          overflow: "hidden",
          boxShadow: "0 1px 6px rgba(0,0,0,0.35)",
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
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 80,
          fontSize: 17,
          letterSpacing: "0.16em",
          color: "#2a180c",
          background: "rgba(255,248,230,0.88)",
          padding: "8px 14px",
          borderRadius: 8,
          fontFamily: VN_EDITORIAL_SANS,
          textTransform: "uppercase",
          fontWeight: 700,
          boxShadow: "0 2px 10px rgba(0,0,0,0.28)",
          border: "1px solid rgba(58,36,20,0.18)",
        }}
      >
        Born As · Arthur Morgan
      </div>
    </AbsoluteFill>
  );
};
